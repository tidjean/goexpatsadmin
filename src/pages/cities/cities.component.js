import config from '../../js/conf.js'

angular.
    module('cities').
    component('cities', {
        templateUrl: config.rootPath + 'pages/cities',
        controller: function LanguageController(ApiService, $scope, UserService, $location, MediaService) {
            var user = UserService.get()
            if (user == null) {
                $location.path('/signIn');
            } else {
                $scope.cities = []
                $scope.active = null
                $scope.new = {}
                $scope.api = ApiService.getUrlMedias()

                function loadCities() {
                    ApiService.get("content", "getCities").then(r => {
                        //set the light and status as boolean
                        r.data.obj.forEach(city => {
                            city.light = city.light == "1"
                            city.status = city.status == "1"
                        })

                        //save the cities
                        $scope.cities = r.data.obj
                        $scope.new = {}
                    });
                }

                //get the cities informations at the loading
                loadCities()


                //define the active row
                $scope.setActive = (id) => {
                    $scope.active = id
                }

                //send the data to save to the server
                $scope.save = (item) => {
                    ApiService.post('content', "saveCity", {
                        city: item
                    }).then((r) => {
                        if (r.data.success) {
                            loadCities()
                            $('#saved').toast('show')
                        } else {
                            alert(r.data.message)
                        }
                    })
                }

                //upload the image for the sharing
                $scope.uploadFile = (files, city) => {
                    //decode json from city
                    city = JSON.parse(city)

                    var data = {
                        id: city.id,
                        api: city.api
                    }

                    console.log(files)
                    MediaService.add(files[0], "content", "uploadCityImage", data).then((r) => {
                        if (r.data.success) {
                            loadCities()
                        } else {
                            alert(r.data.message)
                        }
                    })
                }
            }
        }
    });