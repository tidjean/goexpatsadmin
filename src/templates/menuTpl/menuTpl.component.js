import * as $2 from 'jquery'
angular.
module('menutpl').
component('menutpl', {
    templateUrl: '/templates/menuTpl',
    controller: function MenuTplController(UserService, $scope, $location) {
        $scope.isActive = (link) => {
            return ($location.$$path == link) ? 'active' : ''
        }

        $scope.logout = () => {
            UserService.logout()
        }
    }
});