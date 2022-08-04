import config from '../../js/conf.js'

angular.
    module('menutpl').
    component('menutpl', {
        templateUrl: config.rootPath + 'templates/menuTpl',
        controller: function MenuTplController(UserService, $scope, $location) {
            $scope.isActive = (link) => {
                return ($location.$$path == link) ? 'active' : ''
            }

            $scope.logout = () => {
                UserService.logout()
            }
        }
    });