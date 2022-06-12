var GoExpatsApp = angular.module('GoExpatsApp', ['ngRoute', 'Templates', 'Pages']);

let bo = 'https://www.goexpats.com/index.php?option=com_goexpatsapi&'

angular.
    module('GoExpatsApp').
    config(function config($routeProvider) {
        $routeProvider.
            when('/signIn', {
                template: "<signin></signin>"
            }).
            when('/languages', {
                template: "<languages></languages>"
            }).
            when('/users', {
                template: "<users></users>"
            }).
            when('/votes', {
                template: "<votes></votes>"
            }).
            when('/contents', {
                template: "<contents></contents>"
            }).
            when('/content/:id', {
                template: '<form-content></form-content>'
            }).
            when('/content/:type/:id', {
                template: '<form-content></form-content>'
            }).
            otherwise('/home');

        // $locationProvider.html5Mode(true);
    });

angular.
    module('GoExpatsApp').directive('ngEnter', function () {
        return function (scope, element, attrs) {
            element.bind("keydown keypress", function (event) {
                if (event.which === 13) {
                    scope.$apply(function () {
                        scope.$eval(attrs.ngEnter);
                    });

                    event.preventDefault();
                }
            });
        };
    });