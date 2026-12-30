/*  
    Takes a bang in and outputs the phase of the moon per table below
    as well as the % of illumination. I'm 85% confident in the accuracy.
*/

inlets = 1;
outlets = 3;

// https://en.wikipedia.org/wiki/Lunar_month#Synodic_month
const synodic_month = 29.53059;

// Jan 6, 2000 per https://aa.usno.navy.mil/data/JulianDate
const new_moon_jd = 2451550.28; 

const date = new Date(Date.now());

const [month, day, year] = [
    date.getMonth(),
    date.getDate(),
    date.getFullYear(),
];

// https://orbital-mechanics.space/reference/julian-date/
function julian_date(month, day, year) {
    A = Math.floor((month - 14) / 12);
    B = 1461 * (year + 4800 + A)
    C = 367 * (month - 2 - (12 * A));
    E = Math.floor((year + 4900 + A) / 100)
    return Math.floor(B / 4) + Math.floor(C / 12) - Math.floor(3 * E / 4) + day - 32075
}

let age = (julian_date(month, day, year) - new_moon_jd) % synodic_month;
let fraction = age / synodic_month;
let illumination = 0.5 * (1 - Math.cos(2 * Math.PI * fraction));

// Emoji in javascript:
// https://stackoverflow.com/questions/46043330/how-to-insert-emoticons-chars-into-js-script

let phase;
let emoji;
if (age <= 1 || age > 28.53) {phase = 0; emoji = 0x1F311;}
    else if (age <= 6.38) {phase = 1; emoji = 0x1F312;}
    else if (age <= 8.38) {phase = 2; emoji = 0x1F313;}
    else if (age <= 13.77) {phase = 3; emoji = 0x1F314;}
    else if (age <= 15.77) {phase = 4; emoji = 0x1F315;}
    else if (age <= 21.15) {phase = 5; emoji = 0x1F316;}
    else if (age <= 23.15) {phase = 6; emoji = 0x1F317;}
    else {phase = 7; emoji = 0x1F318;};

function bang() {
  outlet(0, phase);
  outlet(1, illumination);
  outlet(2, "set", String.fromCodePoint(emoji));
}   

/* 
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date

    0 = "New Moon"
    1 = "Waxing Crescent Moon"
    2 = "First Quarter Moon"
    3 = "Waxing Gibbous Moon"
    4 = "Full Moon"
    5 = "Waning Gibbous Moon"
    6 = "Last Quarter Moon"
    7 = "Waning Crescent Moon"  
*/ 
