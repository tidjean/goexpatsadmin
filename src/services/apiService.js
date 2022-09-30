import config from '../js/conf.js'
angular.module('GoExpatsApp').factory('ApiService', function (UserService, $http) {


    let bo = config.apiUrl;

    var apiservice = {}

    //GET 
    apiservice.get = (object, action, extra = null) => {
        var user = UserService.get()
        var url = bo + object + "/" + action + '/'
        url += "?code=" + ((user != null) ? user.wechatid : '')
        if (extra != null) {
            url += extra
        }
        return $http({
            method: "GET",
            url
        })
    }

    //POST
    apiservice.post = (object, action, data) => {
        var user = UserService.get()
        return $http({
            method: "POST",
            data,
            url: bo + object + "/" + action + "/?code=" + ((user != null) ? user.wechatid : ''),
        })
    }

    return apiservice
})