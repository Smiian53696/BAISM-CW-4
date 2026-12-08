Java.perform(function () {
    var Networking = Java.use("com.mobilesec.lab.Networking");
    var method = Networking.prepareUrlToSendDataToSecureServer.overload();

    method.implementation = function () {
        var result = method.call(this);
        console.log("Secure URL: " + result);
        return result;
    };
});