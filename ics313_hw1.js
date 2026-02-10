
class selfObject 
{
    // contructor makes the empty structure hence the [] and null
    constructor() 
    {
        this.slots = {};                
        this.parentSlotNames = [];      
        this.value = null;              
        this.messages = [];             
        this.primitiveFunc = false;     
    }
    // creates a copy for each object using the structure above
    copy() 
    {
        const obj = new selfObject();
        obj.slots = Object.assign({}, this.slots);
        obj.parentSlotNames = this.parentSlotNames.slice();
        obj.value = this.value;
        obj.messages = this.messages.slice();
        obj.primitiveFunc = this.primitiveFunc;
        return obj; 
    }
    
    // assigns the objects to a slot
    assignSlot(name, obj) 
    {
    this.slots[name] = obj;
    }
    // it marks an existing slot as a parent so that bfs knows where to go if an object does not have a slot
    makeParent(name) 
    {
        if (this.slots[name] && !this.parentSlotNames.includes(name)) 
        {
            this.parentSlotNames.push(name); 
        }
    }
    // creates a new slot for an object and then marks it as a parent if it doesn't exist already 
    assignParentSlot(name, obj) 
    {
        this.assignSlot(name, obj);
        this.makeParent(name);
    }

    // BFS strucuture
    // Only runs if the object does not have a slot
    // The BFS is to search the parents 
    
    BFS(targetSlot) 
    {
        const queue = [this];
        const visited = new Set([this]);

        while (queue.length) 
        {
            const current = queue.shift();
            if (current.slots.hasOwnProperty(targetSlot)) return current.slots[targetSlot];

        for (const parentname of current.parentSlotNames) 
        {
            const parent = current.slots[parentname];
            if (parent && !visited.has(parent)) 
            {
                visited.add(parent);
                queue.push(parent);
            }
        }
    }
    return null;
}
    // using the BFS, it search for object stored in the target slot
    // if function or method then copy without changing the original
    // else(if not a behavoir) solve directly
    // links the method copy to the receiving object
    sendAMessage(targetSlot) 
    {
        const target = this.BFS(targetSlot);
        if (target.primitiveFunc || target.messages.length > 0) {
            const invocation = target.copy();
            invocation.assignParentSlot("parent", this);
        return invocation.evaluate();
    }
    return target.evaluate();
    }
    // same concept as sendAMessage but with parameters
    sendAMessageWithParameters(targetSlot, parameterObj) 
    {
        const target = this.BFS(targetSlot);
        const invocation = target.copy();
        invocation.assignParentSlot("parent", this);
        invocation.assignSlot("parameter", parameterObj);
    return invocation.evaluate();
  }
  
    // the evaluate capability 
    // if primitiveFunc it will run the function
    // if method it will run the messages
    // if primitive value will return a copy
    // if object it will return itself
    evaluate() 
    {
        if (this.primitiveFunc) {
        return this.value(this); 
    }

    if (this.messages.length > 0) 
    {
        let last = this;
        for (const msg of this.messages) 
        {
            last = this.sendAMessage(msg);
        }
      return last;
    }

    return this.value !== null ? this.copy() : this;
  }
    // Prints the results
    print() 
    {
        return this.value !== null ? String(this.value) : "Object";
    }
}

// Testing 1 numbers
const numberTraits = new selfObject();
const addMethod = new selfObject();
addMethod.primitiveFunc = true;
addMethod.value = (actitivation) => 
{
  const a = actitivation.slots.parent.value; 
  const b = actitivation.slots.parameter.value; 
  const resultObj = new selfObject();
  resultObj.value = a + b;
  return resultObj;
};
numberTraits.assignSlot("+", addMethod);
const n6 = new selfObject();
n6.value = 6; 
n6.assignParentSlot("traits", numberTraits);
const n7 = new selfObject();
n7.value = 7; 
const result = n6.sendAMessageWithParameters("+", n7);
console.log(`Object 1 is: ${n6.print()}`);
console.log(`Object 2 is: ${n7.print()}`);
console.log(`Result: ${result.print()}`);

// Testing 2 words
const letterTraits = new selfObject();
const addMethod2 = new selfObject();
addMethod.primitiveFunc = true;
addMethod.value = (actitivation) => 
{
  const a = actitivation.slots.parent.value; 
  const b = actitivation.slots.parameter.value; 
  const resultObj = new selfObject();
  resultObj.value = a + b;
  return resultObj;
};
numberTraits.assignSlot("+", addMethod);
const w1 = new selfObject();
w1.value = "Hello"; 
w1.assignParentSlot("traits", numberTraits);
const w2 = new selfObject();
w2.value = " World"; 
const result2 = w1.sendAMessageWithParameters("+", w2);
console.log(`Object 1 is: ${w1.print()}`);
console.log(`Object 2 is: ${w2.print()}`);
console.log(`Result: ${result2.print()}`);