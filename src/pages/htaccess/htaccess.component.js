import config from '../../js/conf.js'

angular.
    module('htaccess').
    component('htaccess', {
        templateUrl: config.rootPath + 'pages/htaccess',
        controller: function LanguageController(ApiService, $scope, UserService, $location, MediaService) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                $scope.contentAPI = ''
                $scope.contentWWW = ''

                ApiService.get('content', 'getHtaccess').then((r) => {
                    if (r.data.success) {
                        $scope.contentAPI = r.data.obj.api
                        $scope.contentWWW = r.data.obj.www
                    } else {
                        alert(r.data.message)
                    }
                })

                //upload the image for the sharing
                $scope.save = () => {
                    //set the data with the content api and www
                    var data = {
                        api: $scope.contentAPI,
                        www: $scope.contentWWW
                    }
                    ApiService.post('content', 'setHtaccess', data).then((r) => {
                        $('#saved').toast('show')
                    })
                }
            }
        }
    });