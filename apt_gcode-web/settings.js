export function getSettings(){
    const preset = document.getElementById("preset").value;
    const input = document.getElementById("apt-code-version").value;
    const settings = {};

    if (input === "catiav5_1_0"){
        settings = {
            preset: preset,
            file: document.getElementById("customFile").files[0],
            demo: document.getElementById("demoSelect").value,
            textInput: document.getElementById("textInput").value,
            inputEncoding: "utf-8",
            downloadOutput: document.getElementById("downloadOutputCheck").checked,
            output: {}
        };
    }

    if (preset === "custom"){
        settings.output.filename = document.getElementById("filename").value;
        settings.output.encoding = document.getElementById("enc_output").value;
        settings.output.extension = document.getElementById("extension").value;

    }
    else if (preset === "WinNC_sinumerik") {
        settings.output.filename = document.getElementById("filename").value;
        settings.output.encoding = "utf-8";
        settings.output.extension = ".mpf";

    }
    return settings;
}
