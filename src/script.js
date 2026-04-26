const listItem = document.querySelectorAll(".list-group-item")

console.log(listItem[3])

function fade(){
    setTimeout(() => {
        this.style.height = '0.1em';
        this.style.opacity ='0'
        setTimeout(() => {
            this.remove()
        },100)
        
        

    },400)
}

for (x of listItem) {
    x.onclick = fade
}

console.log('I am working')

