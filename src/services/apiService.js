angular.module('GoExpatsApp').factory('ApiService', function(UserService, $http) {

    let bo = 'https://dev.goexpats.com/index.php?option=com_goexpatsapi&'

    var apiservice = {}

    //GET
    apiservice.get = (object, action) => {
        var user = UserService.get()
        return $http({
            method: "GET",
            url: bo + "object=" + object + "&action=" + action + "&code=" + ((user != null) ? user.wechatid : ''),
        })
    }

    //POST
    apiservice.post = (object, action, data) => {
        var user = UserService.get()
        console.log(user)
        return $http({
            method: "POST",
            data,
            url: bo + "object=" + object + "&action=" + action + "&code=" + ((user != null) ? user.wechatid : ''),
        })
    }

    return apiservice
})