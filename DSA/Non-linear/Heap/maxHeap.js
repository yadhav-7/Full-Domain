class Heap{
  constructor(){
    this.heap = []
  }
  insert(value){
    this.heap.push(value)
    this.heapifUp()
  }
  heapifUp(){
    let index = this.heap.length-1
    let parent = Math.floor((index- 1) /2)
    while(index > 0&&this.heap[parent]<this.heap[index]){
      [this.heap[parent],this.heap[index]] = [this.heap[index],this.heap[parent]]
      index = parent
      parent = Math.floor((index- 1) /2)
    }
  }

  remove(){
    if(this.heap.length===0)return 
    if(this.heap.length===1)return this.heap.pop()
    this.heap[0] = this.heap.pop()
    this.heapIfdown()
  }
  heapIfdown(){
    let index = 0
    while(true){
      let left = Math.floor((index*2)+1)
      let right = Math.floor((index*2)+2)
      let large = index
      if(left<this.heap.length&&this.heap[left]>this.heap[large]){
        large = left
      }
      if(right<this.heap.length&&this.heap[right]>this.heap[large]){
        large = right
      }

      if(index===large)break
      
      [this.heap[large],this.heap[index]]=[this.heap[index],this.heap[large]]
      
      index = large
    }
  }
}

const heap = new Heap()
heap.insert(100)
heap.insert(90)
heap.insert(80)
heap.insert(70)
heap.insert(60)
heap.insert(50)
heap.remove()
console.log(heap.heap)