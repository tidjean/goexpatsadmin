import config from '../../js/conf.js'

angular.
    module('formContent').
    component('formContent', {
        templateUrl: config.rootPath + 'pages/formContent',
        controller: function formContentController(ApiService, $scope, UserService, $location, $routeParams, FileUploader) {

            //define variable
            $scope.uploader = new FileUploader()
            $scope.referenceArticle = 'https://mp.weixin.qq.com/s/lYLVaVbfiJGIhe4CVXUTqg'
            $scope.loadingGetReference = false
            $scope.content = {}
            $scope.type = ''

            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                var id = $routeParams.id
                var type = $routeParams.type
                $scope.type = type

                if (id > 0) {
                    ApiService.get(type, "get", "&id=" + id).then(r => {
                        $scope.content = r.data.obj
                    });
                } else {
                    //create a new content
                }

                //get the refence from the API
                $scope.getReferenceFn = () => {
                    $scope.loadingGetReference = true
                    ApiService.post('article', "getReference", { url: $scope.referenceArticle }).then(r => {
                        $scope.content.title = r.data.obj.title
                        $scope.content.introtext = r.data.obj.introtext
                        $scope.content.medias.push(r.data.obj.image)
                        $scope.loadingGetReference = false
                    });
                }

                $scope.getScopeFn = () => {
                    console.log($scope.referenceArticle)
                    console.log($scope.content.title)
                    console.log($scope.content.medias)
                }
            }

        }
    });