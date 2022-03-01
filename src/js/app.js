var GoExpatsApp = angular.module('GoExpatsApp', ['ngRoute', 'Templates', 'Pages', 'ui.bootstrap']);

let bo = 'https://dev.goexpats.com/index.php?option=com_goexpatsapi&'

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
    otherwise('/home');

    // when('/phones/:phoneId', {
    //     template: '<phone-detail></phone-detail>'
    // }).
    // $locationProvider.html5Mode(true);
});