angular.module('GoExpatsApp').factory('PlaceService', function (ApiService) {

    var placeservice = {}

    //get the place
    placeservice.get = (id) => {
        return ApiService.get('place', "get", "&id=" + id)
    }


    placeservice.getAllTags = () => {
        return ApiService.get('place', "getAllTags")

    }
    return placeservice
})