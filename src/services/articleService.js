angular.module('GoExpatsApp').factory('ArticleService', function (ApiService, MediaService) {

    var articleservice = {}

    //get the article
    articleservice.get = (id) => {
        return ApiService.get('article', "get", "&id=" + id)
    }


    articleservice.getMainTags = () => {
        return ApiService.get('article', "getMainTags")
    }

    articleservice.getReference = (url) => {
        return ApiService.post('listing', 'getReference', { url })
    }

    articleservice.save = (article) => {
        if (article.id > 0) {
            return ApiService.post('article', 'edit', article)
        } else {
            return ApiService.post('article', 'add', article)
            // if (article.medias.length > 0) {
            // ApiService.post('article', 'add', article).then(r => {
            //     article.medias.forEach(element => {
            //         var data = {
            //             listing_id: r.data.obj.id,
            //             mediatype: element.type
            //         }
            //         MediaService.add(element, "media", "add", data)
            //     })
            //     // return Promise.resolve(r)
            // })
            // } else {
            // }
        }
    }

    return articleservice
})