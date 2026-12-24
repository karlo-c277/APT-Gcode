let output = [];

export function wError (line){
    write(line);
    console.error(line);
}


export function clearOutput(){
    output = [];
    const terminal = document.getElementById("terminalOutput");
    if (terminal) {
        terminal.textContent = "Translating... Please wait."; 
    }
}


export function write(line){
    if (!line) {
        line = "";
    }
    const trimmedLine = line.trim();
    
    if (trimmedLine !== ""){
        output.push(trimmedLine);
        const terminal = document.getElementById("terminalOutput");
        if (terminal) {
            if (terminal.textContent === "Translating... Please wait." || terminal.textContent === "") {
                terminal.textContent = trimmedLine;
            } else {
                terminal.textContent += "\n" + trimmedLine;
            }
            terminal.scrollTop = terminal.scrollHeight;
        }
    }
    console.log("###" + line);
}


export function buildOutput(){
    return output.join("\n");
}


export function downloadOutput(text,settings){

    const blob = new Blob([text],{
        type:
        "text/plain;charset="+settings.output.encoding
    });
    const link = document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download = settings.output.filename + settings.output.extension;
    link.click();
    URL.revokeObjectURL(link.href);
}


export function findDirection(tang1, begin1, center1, tang2, begin2, center2){
    let D = tang1*(begin2-center2)-tang2*(begin1-center1);
    if (D<0){
        return "ccw";
    }
    else if (D>0){
        return "cw";
    }
    else{
        return false;
    }
}

// true means the coordinate is stable does not change- not a part of the plane
export function getPlane(coords){
    let x_value = true;
    let y_value = true;
    let z_value = true;
    let x_last;
    let y_last;
    let z_last;
    for (let [id,x,y,z] of coords){
        x = Number(x);
        y = Number(y);
        z = Number(z);
        if (id === "vec"){
            if (x!==0){
                x_value = false;
            }
            if (y!==0){
                y_value = false;
            }
            if (z!==0){
                z_value = false;
            }
        }
        else if (id === "cor"){
            if (typeof x_last === "undefined" || x_last === x){
                x_last = x;
            }
            else{
                x_value = false;
            }

            if (typeof y_last === "undefined" || y_last === y){
                y_last = y;
            }
            else{
                y_value = false;
            }

            if (typeof z_last === "undefined" || z_last === z){
                z_last = z;
            }
            else{
                z_value = false;
            }
        }
        else if (id==="axs"){
            if (Math.abs(x)===1){
                y_value = false;
                z_value = false;
            }
            else if (x!==0){
                wError("The x component of axis is not perpendicular to base planes");
                return false;
            }
            
            if (Math.abs(y)===1){
                z_value = false;
                x_value = false;
            }
            else if (y!==0){
                wError("The y component of axis is not perpendicular to base planes");
                return false;
            }

            if(Math.abs(z)===1){
                y_value = false;
                x_value = false;
            }
            else if (z!==0){
                wError("The z component of axis is not perpendicular to base planes");
                return false;
            }
        }
    }
    if (x_value && y_value && z_value){
        return null;
    }
    else if (!x_value && !z_value){
        return "xz";
    }
    else if (!y_value && !z_value){
        return "yz";
    }
    else if (!x_value && !y_value){
        return "xy";
    }
    else{
        return false;
    }
}


export function checkVector(i,j,k){
    let isPlanar = false;
    let isSingle = false;
    let isCorrect = false;
    let vector;
    if ((String(i).trim()!== "")&&(String(j).trim()!== "")&&(String(k).trim()!== "")&&((Math.abs(Math.pow(i,2) + Math.pow(j,2) + Math.pow(k,2) - 1)) < 0.01)){
        isCorrect = true;

        if ((i===0) || (j===0) || (k===0)){
            isPlanar = true;
            
            if ((Math.abs(i) === 1)){
                isSingle = true;
                vector = "X";
            }
            if ((Math.abs(j) === 1)){
                isSingle = true;
                vector = "Y";
            }
            if ((Math.abs(k) === 1)){
                isSingle = true;
                vector = "Z";
            }
        }
    }
    return [isCorrect,isPlanar,isSingle,vector];
}


export function getAngl(v_hor, v_vert){
    let angl;
    let angle = Math.atan(Math.abs(v_vert)/Math.abs(v_vert));
    if (v_hor>0&&v_vert>0){
        angl=angle;
    }
    else if (v_hor<0&&v_vert>0){
        angl=180-angle;
    }
    else if (v_hor<0&&v_vert<0){
        angl=180+angle;
    }
    else if (v_hor>0&&v_vert<0){
        angl=360-angle;
    }
    else if (v_hor===0){
        if (v_vert>0){
            angl = 90;
        }
        else if (v_vert < 0){
            angl = 270;
        }
        else{
            angl = 0;
        }
    }
    else if (v_vert===0){
        if (v_hor < 0){
            angl = 180;
        }
        else{
            angl = 0;
        }
    }
    return angl;
}

export function checkElements(elements, nr, are_numbers, are_words){
    let el_nr = elements.length;
    let i = 0;
    let returning = [];
    let isOk = true;
    let nr_correct = 0;
    let num = true;
    let str = true;
    for (i; i<nr; i++){
        if (elements[i] && elements[i].trim() !== ""){
            if (Number.isFinite(Number(elements[i]))){
                returning.push({[i+1]: "number"});
                num = are_numbers?.includes(i--);
            }
            else{
                returning.push({[i+1]: "string"});
                str = are_words?.includes(i--);
            }
            nr_correct++;
        }
        else{
            returning.push({[i+1]:"error"});
            isOk = false;
        }
    }

    return [isOk, returning, el_nr, nr_correct, num, str];
}
{}
