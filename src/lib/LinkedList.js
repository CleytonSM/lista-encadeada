export class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this._size = 0;
  }

  get size() {
    return this._size;
  }

  append(song) {
    const newNode = new Node(song);
    
    // Lista vazia
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      // Reencadeia o ponteiro do último nó para o novo nó
      current.next = newNode;
    }
    this._size++;
  }

  prepend(song) {
    const newNode = new Node(song);
    // O próximo do novo nó aponta para o atual head
    newNode.next = this.head;
    // O head passa a ser o novo nó
    this.head = newNode;
    this._size++;
  }

  insertAt(index, song) {
    if (index < 0 || index > this.size) return false;

    if (index === 0) {
      this.prepend(song);
      return true;
    }

    const newNode = new Node(song);
    let current = this.head;
    let previous = null;
    let count = 0;

    // Percorre até o índice
    while (count < index) {
      previous = current;
      current = current.next;
      count++;
    }

    // Reencadeia os ponteiros
    newNode.next = current;
    previous.next = newNode;
    this._size++;
    return true;
  }

  removeAt(index) {
    if (index < 0 || index >= this.size) return null;

    let current = this.head;
    
    if (index === 0) {
      this.head = current.next;
    } else {
      let previous = null;
      let count = 0;

      while (count < index) {
        previous = current;
        current = current.next;
        count++;
      }
      // Reencadeia pulando o nó atual
      previous.next = current.next;
    }
    
    this._size--;
    return current.data;
  }

  removeByTitle(title) {
    if (!this.head) return null;

    let current = this.head;

    if (current.data.title.toLowerCase() === title.toLowerCase()) {
      this.head = current.next;
      this._size--;
      return current.data;
    }

    let previous = null;

    while (current && current.data.title.toLowerCase() !== title.toLowerCase()) {
      previous = current;
      current = current.next;
    }

    if (current) {
      // Reencadeia para remover o nó
      previous.next = current.next;
      this._size--;
      return current.data;
    }

    return null;
  }

  search(query) {
    if (!this.head || !query) return null;

    let current = this.head;
    const lowerQuery = query.toLowerCase();

    while (current) {
      if (
        current.data.title.toLowerCase().includes(lowerQuery) ||
        current.data.artist.toLowerCase().includes(lowerQuery)
      ) {
        return current;
      }
      current = current.next;
    }

    return null;
  }

  moveTo(fromIndex, toIndex) {
    if (fromIndex < 0 || fromIndex >= this.size || toIndex < 0 || toIndex >= this.size || fromIndex === toIndex) {
      return false;
    }

    // Remoção do nó preservando o size por um momento
    let current = this.head;
    let previous = null;
    let count = 0;

    if (fromIndex === 0) {
      this.head = current.next;
    } else {
      while (count < fromIndex) {
        previous = current;
        current = current.next;
        count++;
      }
      previous.next = current.next;
    }
    const nodeToMove = current;
    nodeToMove.next = null;
    this._size--;

    // Inserção do nó
    if (toIndex === 0) {
      nodeToMove.next = this.head;
      this.head = nodeToMove;
    } else {
      let currDest = this.head;
      let prevDest = null;
      let destCount = 0;

      while (destCount < toIndex) {
        prevDest = currDest;
        currDest = currDest.next;
        destCount++;
      }
      
      nodeToMove.next = currDest;
      prevDest.next = nodeToMove;
    }
    this._size++;
    return true;
  }

  toArray() {
    const arr = [];
    let current = this.head;
    while (current) {
      arr.push(current.data);
      current = current.next;
    }
    return arr;
  }

  fromArray(arr) {
    this.head = null;
    this._size = 0;
    arr.forEach(item => this.append(item));
  }

  getAt(index) {
    if (index < 0 || index >= this.size) return null;
    
    let current = this.head;
    let count = 0;
    
    while (count < index) {
      current = current.next;
      count++;
    }
    
    return current.data; // Return the data itself, useful for view
  }
}
