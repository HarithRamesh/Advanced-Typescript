class ListNode<T> {
    data: T;
    next: ListNode<T> | null = null;
   constructor(data: T) {
     this.data = data;
   }
 }
 
 class LinkedList<T> {
   private head: ListNode<T> | null = null;
    
 
   append(value:T) {
     const newNode = new ListNode(value);
     if(!this.head) {
       this.head = newNode;
       return;
     }
     let current = this.head;
     while(current.next) {
       current = current.next;
     }
     current.next = newNode;
   }
 
   print() {
     let current = this.head;
     let result:string = ""
     while(current) {
       result += current.data+"->";
       current = current.next;
     }
     console.log(result+"null");
   }
 
   pop() {
     if(!this.head) {
       console.log("Linkedlist doesn't exist or head is missing");
       return
     }
   
     let current = this.head;
     let prev = current;
     while(current.next) {
       prev = current
       current = current.next;
 
     }
   prev.next = current.next;
   }
 
   shift() {
        if(!this.head) {
       console.log("Linkedlist doesn't exist or head is missing");
       return
     }
     this.head = this.head.next;
   }
 
   deleteEleByValue(value:T) {
       if(!this.head) {
       console.log("Linkedlist doesn't exist or head is missing");
       return
     }
     let current:ListNode<T> = this.head;
     let prev:ListNode<T> = current;
     while(current.data !== value && current.next) {
       prev = current;
       current = current.next;
     }
     if(current === this.head) {
       this.head = this.head.next;
       return
       
     }
     prev.next = current.next;
 
   }
 
   reverse() {
      if(!this.head) {
       console.log("Linkedlist doesn't exist or head is missing");
       return
     }
     let current: ListNode<T> | null = this.head;
     let prev:ListNode<T> | null = null;
     while(current) {
       let nextAddr:ListNode<T> | null = current.next;
       current.next = prev;
       prev = current;
       current = nextAddr
     }
     this.head = prev;
   }
 
 }
 

 const node = new LinkedList();
 node.append(1);
 node.append(2);
 node.append(3);
 node.append(4)
 node.reverse();
 node.deleteEleByValue(1)
 node.print();
 
 
 
 
 