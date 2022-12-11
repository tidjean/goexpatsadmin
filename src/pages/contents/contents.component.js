import config from '../../js/conf.js'

angular.
    module('contents').
    component('contents', {
        templateUrl: config.rootPath + 'pages/contents',
        controller: function contentsController(ApiService, $scope, UserService, $location) {
            var user = UserService.get()

            if (user == null) {
                $location.path('/signIn');
            } else {
                $scope.search = ''
                $scope.types = ['place', 'event', 'classified', 'article']

                function editFn(type, id) {
                    var l = type.length
                    var typeNew = (type.charAt(l - 1) == 's') ? type.slice(0, -1) : type
                    $location.path('/content/' + typeNew + '/' + id);
                }

                function searchFn() {
                    ApiService.get("content", "search", "&q=" + $scope.search).then(r => {
                        $scope.contents = [].concat(r.data.obj.places, r.data.obj.events, r.data.obj.classifieds, r.data.obj.articles)
                    });
                }

                function newFn() {
                    $location.path('/content/new');
                }

                $scope.editFn = editFn
                $scope.searchFn = searchFn
            }
        }
    });