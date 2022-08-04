import config from '../../js/conf.js'

angular.
    module('languages').
    component('languages', {
        templateUrl: config.rootPath + 'pages/languages',
        controller: function LanguageController(ApiService, $scope, UserService, $location) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                $scope.search = ''
                $scope.key = ''
                $scope.keys = []

                //get the languages informations at the loading
                ApiService.get("content", "getLanguages").then(r => {
                    $scope.keys = r.data.obj
                });

                //send the data to save to the server
                $scope.save = () => {
                    ApiService.post('content', "setLanguages", {
                        keys: $scope.keys
                    }).then((r) => {
                        if (r.data.success) {
                            $('#saved').toast('show')
                        } else {
                            alert(r.data.message)
                        }
                    })
                }

                $scope.add = () => {
                    $scope.search = $scope.key
                    $scope.keys.push({
                        key: $scope.key,
                        values: {
                            'en': '',
                            'cn': '',
                            'ru': ''
                        }
                    })
                    $scope.key = ''
                }
                $scope.copyKey = (key) => {
                    $scope.search = key
                }
            }
        }
    });