import config from '../../js/conf.js'

angular.
    module('formContent').
    component('formContent', {
        templateUrl: config.rootPath + 'pages/formContent',
        controller: function formContentController($scope, UserService, $location, $routeParams, FileUploader, PlaceService, ArticleService) {

            //define variable
            $scope.uploader = new FileUploader()
            $scope.loadingGetReference = false
            $scope.content = {}
            $scope.type = ''
            $scope.mainTags = []

            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                var id = $routeParams.id
                var type = $routeParams.type
                $scope.type = type
                $scope.loadingGetReference = true

                if (id > 0) {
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
                            contentService.getMainTags().then(r => {
                                $scope.mainTags = r.data.obj
                            })
                            break;

                    }

                    contentService.get(id).then(r => {
                        console.log(r)
                        $scope.content = r.data.obj
                        $scope.content.medias.push(r.data.obj.image)
                        $scope.loadingGetReference = false
                    })
                } else {
                    //create a new content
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
        }
    });