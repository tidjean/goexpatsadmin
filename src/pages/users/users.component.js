import config from '../../js/conf.js'

angular.
    module('users').
    component('users', { // This name is what AngularJS uses to match to the `<phone-list>` element.
        templateUrl: config.rootPath + 'pages/users',
        controller: function UsersController(ApiService, $scope, UserService, $location) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                //variables
                $scope.search = ''

                //functions
                $scope.searchFn = searchFn

                function searchFn() {
                    ApiService.get("user", "search", "&q=" + $scope.search).then(r => {
                        $scope.users = r.data.obj
                    });
                }
            }
        }
    });