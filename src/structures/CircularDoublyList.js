class Node {
  constructor(value) {
    this.value = value
    this.next = null
    this.previous = null
  }
}

class CircularDoublyList {
  constructor() {
    this.head = null
    this.tail = null
    this.current = null
    this.length = 0
  }

  append(value) {
    const newNode = new Node(value)
    if (!this.head) {
      this.head = newNode
      this.tail = newNode
      newNode.next = newNode
      newNode.previous = newNode
      this.current = newNode
    } else {
      newNode.previous = this.tail
      newNode.next = this.head
      this.tail.next = newNode
      this.head.previous = newNode
      this.tail = newNode
    }
    this.length++
  }

  next() {
    if (!this.current) return null
    this.current = this.current.next
    return this.current.value
  }

  previous() {
    if (!this.current) return null
    this.current = this.current.previous
    return this.current.value
  }

  getCurrent() {
    if (!this.current) return null
    return this.current.value
  }

  size() {
    return this.length
  }
}

export default CircularDoublyList