angular.
    module('menutpl').
    component('menutpl', {
        templateUrl: '/admin/templates/menuTpl',
        controller: function MenuTplController(UserService, $scope, $location) {
            $scope.isActive = (link) => {
                return ($location.$$path == link) ? 'active' : ''
            }

            $scope.logout = () => {
                UserService.logout()
            }
        }
    });