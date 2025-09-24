class Stack<T> {
    private arr: T[] = [];
    private capacity:number;
  
    constructor(capacity:number) {
      this.capacity = capacity;
    }
  
    push(data:T) {
      if(this.arr.length < this.capacity)   this.arr.unshift(data);
      else console.log("stack capacity is full");
    }
    pop() {
      this.isEmpty() ? console.log("Stack is empty to pop items") : this.arr.shift();
    }
    peek():T {
      return this.arr[0];
    }
  
    isEmpty(): boolean {
      if(this.arr.length === 0) {
        return true;
      }
      return false;
  
    }
    isFull() {
      if(this.arr.length === this.capacity) return true;
      else return false;
    }
    print() {
      console.log(this.arr);
    }
  }
const stack = new Stack(4);
 stack.push(1)
 stack.push(2)
 stack.push(3)
 stack.push(4)
 stack.isEmpty();
 stack.isFull();
 stack.peek();
 stack.pop();
 stack.print()