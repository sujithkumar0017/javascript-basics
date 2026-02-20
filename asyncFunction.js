async function delay(){
    return new Promise(resolve=>{
        setTimeout(()=>{
            console.log("Hello, World!");
            resolve();
        }, 2000);
    })
}

async function main(){
    console.log("Waiting for the message...");
    await delay();
    console.log("Message received!");
}
main();