const {fork} = require('child_process')
console.log('parent started')
const child = fork('./child')
child.on('close',(code)=>{
    console.log('child process finished')
    console.log('exit code',code)
})
