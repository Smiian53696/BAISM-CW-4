Java.perform(function () {
    Java.deoptimizeEverything();

    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");
    var Networking = Java.use("com.mobilesec.lab.Networking");

    RootDetector.isDeviceRooted.implementation = function () {
        console.log("[+] Root detection bypassed");
        return false;
    };

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        console.log("[+] URL changed");
        return "https://example.com/test";
    };

    console.log("[+] Bypass loaded");
});