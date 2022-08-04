import config from '../../js/conf.js'

angular.
    module('signIn').
    component('signin', { // This name is what AngularJS uses to match to the `<phone-list>` element.
        templateUrl: config.rootPath + 'pages/signIn',
        controller: function SignInController(UserService, ApiService, $scope, $location) {
            let that = this

            $scope.login = ''
            $scope.password = ''
            // var obj = new WxLogin({
            //     self_redirect: true,
            //     id: "login_container",
            //     appid: "wx57d2f234802d3fda",
            //     scope: "snsapi_login",
            //     redirect_uri: "%2F%23%21home"
            // });
            // https://api.weixin.qq.com/sns/oauth2/access_token?appid=wx57d2f234802d3fda&secret=97c7b4a1af6a71055ea0d5807f6f0bbb&code=CODE&grant_type=authorization_code

            var user = UserService.get()
            if (user != null) {
                $location.path('/home');
            }

            $scope.loginFn = () => {
                var data = {
                    email: $scope.login,
                    password: $scope.password
                }

                ApiService.post('user', 'getFromAdmin', data).then(r => {
                    if (r.data.success == true) {
                        document.cookie = "user=" + encodeURIComponent(JSON.stringify(r.data.obj)) + "; max-age=" + 30 * 24 * 60 * 60;
                        $location.path('/home');
                    }
                })
            }
        }
    });