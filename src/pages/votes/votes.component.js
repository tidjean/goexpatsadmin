import config from '../../js/conf.js'

angular.
    module('votes').
    component('votes', {
        templateUrl: config.rootPath + 'pages/votes',
        controller: function LanguageController(ApiService, $scope, UserService, $location) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                $scope.votes = []
                $scope.cities = []
                $scope.tags = []
                $scope.new = {}
                $scope.results = {}

                $scope.newFn = () => { }
                $scope.delFn = () => { }
                $scope.changeStateFn = () => { }
                $scope.add = () => { }

                //get the votes informations at the loading
                ApiService.get("place", "getAllVotes").then(r => {
                    $scope.votes = r.data.obj
                    console.log($scope.votes)
                });

                //get the votes informations at the loading
                ApiService.get("tag", "getAll").then(r => {
                    $scope.tags = r.data.obj
                    console.log($scope.tags)
                });

                //get the votes informations at the loading
                ApiService.get("content", "getCities").then(r => {
                    $scope.cities = r.data.obj
                    console.log($scope.cities)

                });

                //send the data to save to the server
                $scope.newFn = () => {
                    var data = $scope.new
                    ApiService.post('place', 'addVote', data).then(() => {
                        ApiService.get("place", "getAllVotes").then(r => {
                            $scope.votes = r.data.obj
                        });
                    })
                }

                $scope.delFn = (id) => {
                    ApiService.post("place", "delVote", { id }).then(r => {
                        ApiService.get("place", "getAllVotes").then(r => {
                            $scope.votes = r.data.obj
                        });
                    });
                }

                $scope.changeStateFn = (id, state) => {
                    ApiService.post("place", "voteChangeStatus", { id, state })
                }

                $scope.showResultsFn = (index) => {
                    var results = $scope.votes[index]['votes_details']
                    $scope.results = results
                }
            }
        }
    });