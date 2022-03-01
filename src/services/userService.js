angular.module('GoExpatsApp').factory('UserService', function($location) {

    var userservice = {}

    //get the user
    userservice.get = () => {
        var cookies = document.cookie
        var cookies = document.cookie.split(";");

        // Loop through the array elements
        for (var i = 0; i < cookies.length; i++) {
            var cookiePair = cookies[i].split("=");

            /* Removing whitespace at the beginning of the cookie name
            and compare it with the given string */
            if ('user' == cookiePair[0].trim()) {
                // Decode the cookie value and return
                return JSON.parse(decodeURIComponent(cookiePair[1]));
            }
        }
        return null
    }

    userservice.logout = () => {
        document.cookie = "user=; max-age=0";
        $location.path('/signIn');
    }

    return userservice
})