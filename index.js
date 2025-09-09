

const promise = new Promise((res) => res);


// pending - lodini

// rejected - uaryofiti

// fulfiled - warmatebit

JSON.stringify()

let arr = []


// C -create  R - read U- update D-delete
// Get Post Put Delete

const fetchData = fetch("https://api.zoommer.ge/v1/Content/mega-menu") // Promise { status: "pending" }  {status: "fulfilled"}
.then(function(res, rej){
    return res.json()
}).then(res => {
    handleData(res)
}).catch(rej => {
    errorPrint(rej.message)
}).finally(() => {
});

const fetchData1 = fetch('https://jsonplaceholder.typicode.com/posts', {
    method: "Post",
    body: JSON.stringify({
        userId: 1,
        body: "123123234234",
        title: "My post"
    })
}).then(res => res.json()).then(res => console.log(res))


const div = document.querySelector(".container")
const comments = document.querySelector(".comments-container")

function handleData(result) {
    div.innerHTML = "";

    result.forEach(element => {
       const p = document.createElement("p");
       p.textContent = element.body;
       div.appendChild(p); 
    });
}

function errorPrint(mes) {
    alert(mes)
}


async function asyncHandleData () {
    try {
        const fetchData = await fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
        const resultArr = await fetchData.json();


        comments.innerHTML = ""

        resultArr.forEach(comm => {
            const p = document.createElement("p");
        p.textContent = comm.name;
        comments.appendChild(p); 
        })
    } catch (error) {
    } finally {
    }
    
}

// IIFE

function bla(){

}

(
    async function() {
        const req = await fetch("fsdfsdf.com")
    }
)()

asyncHandleData()

// MicroTask

// Sync - MicroTask - MacroTask


// 1 3 2 5 6 4

// 1 3 2 4 5 6


console.log('1')

const callStack = [];
const MicroTaskQueue = [];
const MacroTaskQueue = [];

// 1 3 2 4 5 6 7

const timeout = setTimeout(() => {

    const promise2 = Promise.resolve().then(res => { 
        console.log('5')

    })

    const timeout1 = setTimeout(() => {
        console.log("6")
    }, 0) 
   
    console.log("4")

}, 0)

const interval = setInterval(() => {
    console.log('7')
    clearInterval(interval)
}, 1000)


console.log('3');


const promise1 = Promise.resolve().then(res => console.log("2"))

// MacroTask









