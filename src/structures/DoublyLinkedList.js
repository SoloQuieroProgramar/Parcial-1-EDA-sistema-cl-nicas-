class Node {
  constructor(value) {
    this.value = value
    this.next = null
    this.previous = null
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null
    this.tail = null
    this.length = 0
  }

  append(value) {
    const newNode = new Node(value)

    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      newNode.previous = this.tail
      this.tail.next = newNode
      this.tail = newNode
    }

    this.length++
  }

  removeLast() {
    if (!this.tail) {
      return null
    }

    const removedNode = this.tail

    if (this.head === this.tail) {
      this.head = null
      this.tail = null
    } else {
      this.tail = this.tail.previous
      this.tail.next = null
    }

    this.length--

    return removedNode.value
  }

  size() {
    return this.length
  }
}

export default DoublyLinkedList