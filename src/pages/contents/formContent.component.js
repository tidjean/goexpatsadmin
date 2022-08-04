import config from '../../js/conf.js'

angular.
    module('formContent').
    component('formContent', {
        templateUrl: config.rootPath + 'pages/formContent',
        controller: function formContentController(ApiService, $scope, UserService, $location, $routeParams) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                var id = $routeParams.id
                var type = $routeParams.type
                console.log(id, type)

                if (id > 0) {
                    ApiService.get(type, "get", "&id=" + id).then(r => {
                        $scope.content = r.data.obj
                    });
                } else {
                    //create a new content
                }

            }
        }
    });