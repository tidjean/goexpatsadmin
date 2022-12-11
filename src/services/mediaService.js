angular.module('GoExpatsApp').factory('MediaService', function (ApiService) {

    var mediaservice = {}

    mediaservice.add = (media, object, action, data) => {
        return ApiService.upload(media, object, action, data)
    }

    return mediaservice
})
