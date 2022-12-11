import config from '../../js/conf.js'

angular.
    module('home').
    component('home', { // This name is what AngularJS uses to match to the `<phone-list>` element.
        templateUrl: config.rootPath + 'pages/home',
        controller: function HomeController(UserService, ApiService, $scope, $location) {
            let that = this
        }
    });