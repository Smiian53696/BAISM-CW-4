Java.perform(function () {
    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");
    var method = RootDetector.isDeviceRooted.overload();

    method.implementation = function () {
        var result = method.call(this);
        console.log("Root detection: " + result);
        return result;
    };
});