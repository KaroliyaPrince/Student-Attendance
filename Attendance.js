let student = [
    { name: "Saraya Mohit Haresh", rollno: 101, enrono: 24010101251 },
    { name: "Zalavadiya Heet Siddharth", rollno: 102, enrono: 24010101311 },
    { name: "Darshil Dobariya", rollno: 103, enrono: 24010101065 },
    { name: "Delvadiya Manavkumar Kirtibhai ", rollno: 104, enrono: 123456778912 },
    { name: "Ranpara Jay Manishbhai", rollno: 105, enrono: 24010101238 },
    { name: "Thummar Niraj Bhaveshbhai ", rollno: 106, enrono: 24010101282 },
    { name: "Kachhava Nakul Umeshbhai", rollno: 107, enrono: 24010101116 },
    { name: "Chauhan Aditya Sureshbhai", rollno: 108, enrono: 24010101038 },
    { name: "Katrodiya Sahil Rajeshbhai", rollno: 109, enrono: 24010101139 },
    { name: "Trambadiya Parikshit Parimalbhai ", rollno: 110, enrono: 24010101284 },
    { name: "Jadeja Vishwrajsinh Krushnasinh", rollno: 111, enrono: 24010101107 },
    { name: "Pipalava Smit Ashvinbhai", rollno: 112, enrono: 24010101219},
     { name: "Gohil Harshrajsinh Jitendrasinh", rollno: 113, enrono: 24010101091 },
    { name: "Chavda Maulik Vinodbhai ", rollno: 114, enrono: 24010101043 },
    { name: "Chavda Virendrasinh Ashwinbhai", rollno: 115, enrono: 24010101045},
]
temp = "<table class='table fs-5 align-middle' id='myTable'>" +

    "<thead>" +
    "<tr>" +
    "<th>Roll No.</th>" +
    "<th>Enrolment No.</th>" +
    "<th>Student Name</th>" +
    "<th colspan='3'></th>" +
    "</tr>" +
    "</thead>" +
    "<tbody>"

for (i = 0; i < student.length; i++) {
    temp += "<tr class='tr'>" +
        "<td scope='col' style='color: #4f46e5;' class='rollno'>" + student[i].rollno + "</td>" +
        "<td scope='col' class='enrono'>" + student[i].enrono + "</td>" +
        "<td scope='row'>" + student[i].name + "</td>" +
        "<td class='P_A'>P</td>" +
        "<td>" + "<button class='Present' onclick='Present(this)' value='" + i + "'>Present</button>" + "</td>" +
        "<td>" + "<button class='Absent' onclick='Absent(this)' value='" + i + "'>Absent</button>" + "</td>" +
        "</tr>"
}

temp += "</tbody>" + "</table>"
document.getElementById("table").innerHTML = temp

let Present_list = []
let Absent_list = []
let ref_P_A = document.getElementsByClassName("P_A")
let Present_count = student.length
let Absent_count = 0


for (i = 0; i < student.length; i++) {
    Present_list.push(student[i].rollno)
    ref_P_A[i].style.color = 'green'
}

Ref_roll_no = document.getElementsByClassName("rollno")
Ref_enrono_no = document.getElementsByClassName("enrono")

function All_Absent() {

    Present_list = []

    for (i = 0; i < student.length; i++) {
        Absent_list.push(student[i].rollno)
        ref_P_A[i].style.color = 'red'
        ref_P_A[i].innerHTML = 'A'

    }
    Present_count = 0
    Absent_count = student.length
    set_Absent = new Set(Absent_list)
    Absent_list = [...set_Absent]
}





function Reset() {
    Present_list = []
    Absent_list = []

    for (i = 0; i < student.length; i++) {
        Present_list.push(student[i].rollno)
        ref_P_A[i].style.color = 'green'
        ref_P_A[i].innerHTML = 'P'

    }
    Present_count = student.length
    Absent_count = 0
    set_present = new Set(Present_list)
    Present_list = [...set_present]

}

function Absent(t) {
    index = Present_list.indexOf(student[t.value].rollno);
    ref_P_A[t.value].style.color = 'red'
    ref_P_A[t.value].innerHTML = 'A'

    Absent_list.push(student[t.value].rollno);
    if (index != -1) {
        Present_list.splice(index, 1)
        Absent_count++;
        Present_count--;
    }

}

function Present(t) {
    index = Absent_list.indexOf(student[t.value].rollno)
    ref_P_A[t.value].style.color = 'green'
    ref_P_A[t.value].innerHTML = 'P'


    Present_list.push(student[t.value].rollno)
    if (index != -1) {
        Absent_list.splice(index, 1)
        Absent_count--;
        Present_count++;
    }

}




function Save_Attendance() {
    let filedset = ''

    set_present = new Set(Present_list)
    Present_list = [...set_present]

    set_absent = new Set(Absent_list)
    Absent_list = [...set_absent]

    let date = new Date();

    filedset += '<div class="fieldset">' +
        '<span id="legend">' + date + '</span>' +
        '<p>Present Student : ' + Present_list.sort() + '</p>' +
        '<p>Absent Student : ' + Absent_list.sort() + '</p>' +
        '<p>Number Of Present Student : '+Present_count+'</p>' +
        '<p>Number of Absent Student : '+Absent_count+'</p>' +
        '</div>' +
        '</div>'

    ref = document.getElementById("Attendance_data")
    ref.innerHTML = filedset

    Reset();
}
