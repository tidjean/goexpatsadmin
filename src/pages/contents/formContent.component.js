import config from '../../js/conf.js'

angular.
    module('formContent').
    component('formContent', {
        templateUrl: config.rootPath + 'pages/formContent',
        controller: function formContentController($scope, UserService, $location, $routeParams, FileUploader, PlaceService, ArticleService, MediaService) {

            //define variable
            $scope.uploader = new FileUploader()
            $scope.loadingGetReference = false
            $scope.content = {}
            $scope.type = ''
            $scope.mainTags = []
            $scope.uploader = new FileUploader()

            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                var id = $routeParams.id
                var type = $routeParams.type
                $scope.type = type
                $scope.loadingGetReference = true

                var contentService = {}
                switch (type) {
                    case 'place':
                        contentService = PlaceService
                        contentService.getAllTags().then(r => {
                            $scope.mainTags = r.data.obj
                        })
                        break;
                    case 'article':
                        contentService = ArticleService
                        $scope.mainTags = contentService.getMainTags().then(r => {
                            $scope.mainTags = r.data.obj
                        })
                        break;

                }

                if (id > 0) {
                    contentService.get(id).then(r => {
                        console.log(r)
                        $scope.content = r.data.obj
                        $scope.content.medias.push(r.data.obj.image)
                        $scope.loadingGetReference = false
                    })
                } else {
                    $scope.content = {
                        medias: []
                    }
                    $scope.loadingGetReference = false
                }
            }

            //define the function

            $scope.getReferenceReadMoreFn = () => {
                $scope.loadingGetReference = true

                contentService.getReference($scope.content.readmoreWechat).then(r => {
                    console.log(r)
                    $scope.content.title = r.data.obj.title
                    $scope.content.introtext = r.data.obj.introtext
                    $scope.content.medias.push({ type: "photo", src: r.data.obj.image.src })
                    $scope.loadingGetReference = false
                })
            }

            $scope.showScope = () => {
                console.log($scope.content)
            }

            $scope.save = () => {
                $scope.loadingGetReference = true

                contentService.save($scope.content).then(r => {
                    $('#saved').toast('show')

                    //get the list of image from the uploader
                    var medias = $scope.uploader.queue
                    if (medias.length > 0) {
                        medias.forEach(element => {
                            var data = {
                                listing_id: r.data.obj.id,
                                mediatype: 'photo'
                            }
                            MediaService.add(element._file, "media", "add", data)
                        })
                    }
                    $scope.loadingGetReference = false
                    if ($routeParams.id == 0) {
                        $location.path('/content/' + $scope.type + '/' + r.data.obj.id)
                    }
                })
            }
        }
    });