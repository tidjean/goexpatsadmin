import config from '../js/conf.js'
angular.module('GoExpatsApp').factory('ApiService', function (UserService, $http) {


    let bo = config.apiUrl;

    var apiservice = {}

    apiservice.getUrlApi = () => {
        return bo
    }

    apiservice.getUrlMedias = () => {
        console.log(config)
        return config.mediaUrl
    }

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

    apiservice.upload = (file, object, action, data = null) => {
        var user = UserService.get()

        //Take the first selected file
        var fd = new FormData();
        fd.append("file", file);

        //map all data to the formData fd
        Object.keys(data).forEach(function (key, index) {
            fd.append(key, data[key])
        });

        return $http.post(bo + object + "/" + action + "/?code=" + ((user != null) ? user.wechatid : ''), fd, {
            withCredentials: true,
            method: "POST",
            headers: { 'Content-Type': undefined },
            transformRequest: angular.identity
        })

    }

    return apiservice
})