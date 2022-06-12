angular.module('GoExpatsApp').factory('ApiService', function (UserService, $http) {

    let bo = 'https://www.goexpats.com/index.php?option=com_goexpatsapi&'

    var apiservice = {}

    //GET
    apiservice.get = (object, action, extra = null) => {
        var user = UserService.get()
        var url = bo + "object=" + object + "&action=" + action
        if (extra != null) {
            url += extra
        }
        url += "&code=" + ((user != null) ? user.wechatid : '')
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
            url: bo + "object=" + object + "&action=" + action + "&code=" + ((user != null) ? user.wechatid : ''),
        })
    }

    return apiservice
})