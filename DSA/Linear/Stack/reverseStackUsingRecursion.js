//Reverse stack uisng recursion 
class Stack{
  constructor(){
    this.stack = []
  }

  push(value){
    this.stack.push(value)
  }
  pop(){
    if(this.isEmpty())return 'Stack underflow'
    this.stack.pop()
  }
  reverse(){
    if(this.isEmpty())return
    let temp = this.stack.pop()
    this.reverse()
    this.insertBottom(temp)
  }

  insertBottom(value){
    if(this.isEmpty()){
      this.stack.push(value)
      return
    }

    let temp = this.stack.pop()
    this.insertBottom(value)
    this.push(temp)
  }

  isEmpty(){
    return this.stack.length===0
  }

  display(){
    console.log(this.stack)
  }
}

let st = new Stack()
st.push(1)
st.push(2)
st.push(3)
st.push(4)
st.push(5)
st.display()
st.reverse()
st.display()