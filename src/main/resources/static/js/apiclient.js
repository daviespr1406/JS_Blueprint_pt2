
var apiclient = (function () {

    var baseUrl = window.location.origin;

    function getBlueprintsByAuthor(author, callback) {
        if (!author) {
            callback([]);
            return;
        }
        var url = baseUrl + "/blueprints/" + encodeURIComponent(author);
        $.getJSON(url)
            .done(function (data) {
                callback(data);
            })
            .fail(function (jqxhr, status, err) {
                console.error("apiclient.getBlueprintsByAuthor error:", status, err);
                callback(null);
            });
    }

    function getBlueprintsByNameAndAuthor(author, bpname, callback) {
        if (!author || !bpname) {
            callback(null);
            return;
        }
        var url = baseUrl + "/blueprints/" + encodeURIComponent(author) + "/" + encodeURIComponent(bpname);
        $.getJSON(url)
            .done(function (data) {
                callback(data);
            })
            .fail(function (jqxhr, status, err) {
                console.error("apiclient.getBlueprintsByNameAndAuthor error:", status, err);
                callback(null);
            });
    }

    return {
        getBlueprintsByAuthor: getBlueprintsByAuthor,
        getBlueprintsByNameAndAuthor: getBlueprintsByNameAndAuthor
    };

})();
const ApiClient = (function () {
    const apiUrl = "http://localhost:8080/blueprints";

    const getBlueprintsByAuthor = (author) => {
        return $.get(`${apiUrl}/${author}`);
    };

    const putBlueprint = (author, blueprint) => {
        return $.ajax({
            url: `${apiUrl}/${author}/${blueprint.name}`,
            type: 'PUT',
            data: JSON.stringify(blueprint),
            contentType: "application/json"
        });
    };

    const postBlueprint = (author, blueprint) => {
        return $.ajax({
            url: `${apiUrl}/${author}`,
            type: 'POST',
            data: JSON.stringify(blueprint),
            contentType: "application/json"
        });
    };

    const deleteBlueprint = (author, name) => {
        return $.ajax({
            url: `${apiUrl}/${author}/${name}`,
            type: 'DELETE'
        });
    };

    const getAllBlueprints = () => {
        return $.get(apiUrl);
    };

    return {
        getBlueprintsByAuthor,
        putBlueprint,
        postBlueprint,
        deleteBlueprint,
        getAllBlueprints
    };
})();

