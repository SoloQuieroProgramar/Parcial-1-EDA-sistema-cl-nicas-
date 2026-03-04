class Node {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

class LinkedList {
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
      this.tail.next = newNode
      this.tail = newNode
    }

    this.length++
  }

  removeFirst() {
    if (!this.head) {
      return null
    }

    const removedNode = this.head
    this.head = this.head.next

    if (!this.head) {
      this.tail = null
    }

    this.length--

    return removedNode.value
  }

  size() {
    return this.length
  }
}

export default LinkedList