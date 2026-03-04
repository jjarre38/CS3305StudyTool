import { useState } from 'react';

const allQuestions = [
  // ===================== PART 1: CHAPTER 9 MC =====================
  {
    id: 1,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      '________ represents an entity in the real world that can be distinctly identified.',
    options: ['A class', 'An object', 'A method', 'A data field'],
    answer: ['An object'],
    multi: false,
  },
  {
    id: 2,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: '________ is a template that defines objects of the same type.',
    options: ['A class', 'An object', 'A method', 'A data field'],
    answer: ['A class'],
    multi: false,
  },
  {
    id: 3,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'An object is an instance of a ________.',
    options: ['program', 'class', 'method', 'data'],
    answer: ['class'],
    multi: false,
  },
  {
    id: 4,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'The keyword ________ is required to define a class.',
    options: ['static', 'void', 'class', 'int'],
    answer: ['class'],
    multi: false,
  },
  {
    id: 5,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: '________ is invoked to create an object.',
    options: [
      'A constructor',
      'The main method',
      'A method with a return type',
      'A method with the void return type',
    ],
    answer: ['A constructor'],
    multi: false,
  },
  {
    id: 6,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements about constructors are true? (Select all that apply)\nA) Multiple constructors can be defined in a class.\nB) Constructors do not have a return type, not even void.\nC) Constructors must have the same name as the class itself.\nD) Constructors are invoked using the new operator when an object is created.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 7,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements about default constructors are true? (Select all that apply)\nA) A default constructor is provided automatically if no constructors are explicitly defined.\nB) At least one constructor must always be defined explicitly.\nC) Every class has a default constructor.\nD) The default constructor is a no-arg constructor.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'D'],
    multi: true,
  },
  {
    id: 8,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'The default value for data field of a boolean type, numeric type, object type is ________, respectively.',
    options: [
      'true, 1, Null',
      'false, 0, null',
      'true, 0, null',
      'true, 1, null',
      'false, 1, null',
    ],
    answer: ['false, 0, null'],
    multi: false,
  },
  {
    id: 9,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements about variables are true? (Select all that apply)\nA) Local variables do not have default values.\nB) Data fields have default values.\nC) A variable of a primitive type holds a value of the primitive type.\nD) A variable of a reference type holds a reference to where an object is stored in memory.\nE) You may assign an int value to a reference variable.',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 10,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements about the Random class are true? (Select all that apply)\nA) When creating a Random object, you have to specify the seed or use the default seed.\nB) If two Random objects have the same seed, the sequence of random numbers obtained are identical.\nC) The nextInt() method returns the next random int value.\nD) The nextDouble() method returns the next random double value.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 11,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'A method that is associated with an individual object is called ________.',
    options: [
      'a static method',
      'a class method',
      'an instance method',
      'an object method',
    ],
    answer: ['an instance method'],
    multi: false,
  },
  {
    id: 12,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'To prevent a class from being instantiated, ________',
    options: [
      "don't use any modifiers on the constructor.",
      'use the public modifier on the constructor.',
      'use the private modifier on the constructor.',
      'use the static modifier on the constructor.',
    ],
    answer: ['use the private modifier on the constructor.'],
    multi: false,
  },
  {
    id: 13,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'Which is the advantage of encapsulation?',
    options: [
      'Only public methods are needed.',
      'Making the class final causes no consequential changes to other code.',
      "It enables changes to the implementation without changing a class's contract and causes no consequential changes to other code.",
      "It enables changes to a class's contract without changing the implementation.",
    ],
    answer: [
      "It enables changes to the implementation without changing a class's contract and causes no consequential changes to other code.",
    ],
    multi: false,
  },
  {
    id: 14,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements about encapsulating data fields are true? (Select all that apply)\nA) Use the private modifier to encapsulate data fields.\nB) Encapsulating data fields makes the program easy to maintain.\nC) Encapsulating data fields makes the program short.\nD) Encapsulating data fields helps prevent programming errors.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'D'],
    multi: true,
  },
  {
    id: 15,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      "Suppose you wish to provide an accessor method for a boolean property 'finished'. What should the signature be?",
    options: [
      'public void getFinished()',
      'public boolean getFinished()',
      'public boolean isFinished()',
      'public void isFinished()',
    ],
    answer: ['public boolean isFinished()'],
    multi: false,
  },
  {
    id: 16,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'Encapsulation means ________.',
    options: [
      'that data fields should be declared private',
      'that a class can extend another class',
      'that a variable of supertype can refer to a subtype object',
      'that a class can contain another class',
    ],
    answer: ['that data fields should be declared private'],
    multi: false,
  },
  {
    id: 17,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'When invoking a method with an object argument, ________ is passed.',
    options: [
      'the contents of the object',
      'a copy of the object',
      'the reference of the object',
      'the object is copied, then the reference of the copied object',
    ],
    answer: ['the reference of the object'],
    multi: false,
  },
  {
    id: 18,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Given the declaration Circle[] x = new Circle[10], which statement is most accurate?',
    options: [
      'x contains an array of ten int values.',
      'x contains an array of ten objects of the Circle type.',
      'x contains a reference to an array and each element can hold a reference to a Circle object.',
      'x contains a reference to an array and each element can hold a Circle object.',
    ],
    answer: [
      'x contains a reference to an array and each element can hold a reference to a Circle object.',
    ],
    multi: false,
  },
  {
    id: 19,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question: 'You can declare two variables with the same name in ________.',
    options: [
      'a method, one as a formal parameter and the other as a local variable',
      'a block',
      'two nested blocks in a method',
      'different methods in a class',
    ],
    answer: ['different methods in a class'],
    multi: false,
  },
  {
    id: 20,
    chapter: 'Ch.9',
    part: 'Multiple Choice',
    question:
      'Which statements are true about an immutable object? (Select all that apply)\nA) The contents of an immutable object cannot be modified.\nB) All properties must be private.\nC) All properties must be of primitive types.\nD) A readable object type property must also be immutable.\nE) An immutable object contains no mutator methods.',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'B', 'D', 'E'],
    multi: true,
  },

  // ===================== PART 1: CHAPTER 18 MC =====================
  {
    id: 21,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question:
      'Which statements about recursive methods are true? (Select all that apply)\nA) Every recursive method must have a base case or stopping condition.\nB) Every recursive call reduces the original problem, bringing it closer to a base case.\nC) Infinite recursion can occur if recursion does not converge to a base case.\nD) Every recursive method must have a return value.\nE) A recursive method is invoked differently from a non-recursive method.',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'B', 'C'],
    multi: true,
  },
  {
    id: 22,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question:
      'Which statements about recursive vs. non-recursive methods are true? (Select all that apply)\nA) Recursive methods run faster than non-recursive methods.\nB) Recursive methods usually take more memory space than non-recursive methods.\nC) A recursive method can always be replaced by a non-recursive method.\nD) Using recursion can give a natural, simple solution to a program that would otherwise be difficult to solve.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['B', 'C', 'D'],
    multi: true,
  },
  {
    id: 23,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question:
      'Consider f1 (returns n + f1(n-1)) and f2 (returns f2(n-1, n+result)). Which is tail recursive?',
    options: [
      'f1 is tail recursion, but f2 is not',
      'f2 is tail recursion, but f1 is not',
      'f1 and f2 are both tail recursive',
      'Neither f1 nor f2 is tail recursive',
    ],
    answer: ['f2 is tail recursion, but f1 is not'],
    multi: false,
  },
  {
    id: 24,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question:
      'What is the maximum number of activation records when running ComputeFactorialTailRecursion with input 3? (Count invoking main as 1)',
    options: ['1', '2', '3', '4'],
    answer: ['3'],
    multi: false,
  },
  {
    id: 25,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question: 'Which statement about the Fibonacci series is true?',
    options: [
      'Begins with 0 and 1; each subsequent number is the sum of the preceding two.',
      'Begins with 1 and 1; each subsequent number is the sum of the preceding two.',
      'Begins with 1 and 2; each subsequent number is the sum of the preceding two.',
      'Begins with 2 and 3; each subsequent number is the sum of the preceding two.',
    ],
    answer: [
      'Begins with 0 and 1; each subsequent number is the sum of the preceding two.',
    ],
    multi: false,
  },
  {
    id: 26,
    chapter: 'Ch.18',
    part: 'Multiple Choice',
    question:
      'What are the base cases in:\npublic static void xMethod(int n) {\n  if (n > 0) {\n    System.out.print(n % 10);\n    xMethod(n / 10);\n  }\n}',
    options: ['n > 0', 'n <= 0', 'no base cases', 'n < 0'],
    answer: ['n <= 0'],
    multi: false,
  },

  // ===================== PART 1: CHAPTER 20 MC =====================
  {
    id: 27,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'All the concrete classes in the Java Collections Framework implement ________.',
    options: [
      'the Cloneable interface',
      'the Serializable interface',
      'the Comparable interface',
      'the Comparator interface',
    ],
    answer: ['the Serializable interface'],
    multi: false,
  },
  {
    id: 28,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which methods are in the Collection interface? (Select all that apply)\nA) clear()\nB) isEmpty()\nC) size()\nD) getSize()',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C'],
    multi: true,
  },
  {
    id: 29,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which methods are in the Collection interface? (Select all that apply)\nA) add(o: E)\nB) addAll(c: Collection<? extends E>)\nC) contains(o: Object): boolean\nD) containsAll(c: Collection<?>): boolean',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 30,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which methods are in the Collection interface? (Select all that apply)\nA) remove(o: Object): boolean\nB) removeAll(c: Collection<?>): boolean\nC) delete(o: E): boolean\nD) deleteAll(c: Collection<?>): boolean',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B'],
    multi: true,
  },
  {
    id: 31,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which statements about the Collections Framework are true? (Select all that apply)\nA) The Collection interface is the root interface for manipulating a collection of objects.\nB) It provides basic operations for adding and removing elements.\nC) AbstractCollection is a convenience class that provides partial implementation for the Collection interface.\nD) Some methods may throw UnsupportedOperationException.\nE) All interfaces and classes are declared using generic type since JDK 1.5.',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'B', 'C', 'D', 'E'],
    multi: true,
  },
  {
    id: 32,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'For an instance of Collection c, you can obtain its iterator using ________.',
    options: [
      'c.getIterator()',
      'c.iterator()',
      'c.iterators()',
      'c.iterable()',
    ],
    answer: ['c.iterator()'],
    multi: false,
  },
  {
    id: 33,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The iterator() method returns an instance of the ________ interface.',
    options: ['Iterator', 'Collection', 'Iterable', 'ArrayList'],
    answer: ['Iterator'],
    multi: false,
  },
  {
    id: 34,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'You can use a for-each loop to traverse all elements in a container object that implements ________.',
    options: ['Iterator', 'Collection', 'Iterable', 'ArrayList'],
    answer: ['Iterable'],
    multi: false,
  },
  {
    id: 35,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question: 'The iterator() method is defined in the ________ interface.',
    options: ['Iterator', 'Collection', 'Iterable', 'ArrayList'],
    answer: ['Iterable'],
    multi: false,
  },
  {
    id: 36,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      "Which statements about Comparable and Comparator are true? (Select all that apply)\nA) Comparable<E> contains compareTo with signature 'public int compareTo(E)'.\nB) Comparator<E> contains compare with signature 'public int compare(E, E)'.\nC) A Comparable object can compare this object with another.\nD) A Comparator object contains compare that compares two objects.",
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 37,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which fills in the blank to sort strings by increasing length? (Select all that apply)\njava.util.Arrays.sort(cities, ________);',
    options: [
      '(s1, s2) -> {return s1.length() - s2.length();}',
      '(s1, s2) -> s1.length() - s2.length()',
      'java.util.Comparator.comparing(String::length)',
      'java.util.Comparator.comparing(s -> s.length())',
    ],
    answer: [
      '(s1, s2) -> {return s1.length() - s2.length();}',
      '(s1, s2) -> s1.length() - s2.length()',
      'java.util.Comparator.comparing(String::length)',
      'java.util.Comparator.comparing(s -> s.length())',
    ],
    multi: true,
  },
  {
    id: 38,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question: 'Which is correct to sort the elements in a list lst?',
    options: [
      'lst.sort()',
      'Collections.sort(lst)',
      'Arrays.sort(lst)',
      'new LinkedList<String>(new String[]{...})',
    ],
    answer: ['Collections.sort(lst)'],
    multi: false,
  },
  {
    id: 39,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which can you use the Collections class methods for? (Select all that apply)\nA) Find the max object in a collection based on compareTo\nB) Find the max object in a collection using a Comparator\nC) Sort a collection\nD) Shuffle a collection\nE) Binary search on a collection',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'B'],
    multi: true,
  },
  {
    id: 40,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question: 'Which statement about Collections utility methods is true?',
    options: [
      'Collections.shuffle(list) returns a new list while original is unchanged.',
      'Collections.reverse(list) returns a new list while original is unchanged.',
      'Collections.sort(list) returns a new list while original is unchanged.',
      'Collections.nCopies(int, Object) returns a new list that consists of n copies of the object.',
    ],
    answer: [
      'Collections.nCopies(int, Object) returns a new list that consists of n copies of the object.',
    ],
    multi: false,
  },
  {
    id: 41,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which statements about Collections.shuffle are true? (Select all that apply)\nA) shuffle(list) randomly reorders the elements in the list.\nB) shuffle(list, Random) randomly reorders with a specified Random object.\nC) Two identical lists may differ after shuffle with no seed.\nD) Two identical lists shuffled with the same Random seed remain identical.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },
  {
    id: 42,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question: 'Which is correct to create a list from an array?',
    options: [
      'new List<String>({"red","green","blue"})',
      'new List<String>(new String[]{"red","green","blue"})',
      'Arrays.asList(new String[]{"red","green","blue"})',
      'new ArrayList<String>(new String[]{"red","green","blue"})',
    ],
    answer: ['Arrays.asList(new String[]{"red","green","blue"})'],
    multi: false,
  },
  {
    id: 43,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'To find the maximum in String[] names = {"red","green","blue"}, use ________.',
    options: [
      'Arrays.max(names)',
      'Arrays.sort(names)',
      'Collections.max(names)',
      'Collections.max(Arrays.asList(names))',
    ],
    answer: ['Collections.max(Arrays.asList(names))'],
    multi: false,
  },
  {
    id: 44,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which can you use the Arrays class methods for? (Select all that apply)\nA) Find the max object in an array based on compareTo\nB) Find the max object in an array using a Comparator\nC) Sort an array\nD) Shuffle an array\nE) Binary search on an array',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['C', 'E'],
    multi: true,
  },
  {
    id: 45,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'java.util.Vector is a subtype of ________ (Select all that apply).',
    options: [
      'java.util.ArrayList',
      'java.util.LinkedList',
      'java.util.AbstractList',
      'java.util.Vector',
      'java.util.List',
    ],
    answer: ['java.util.AbstractList', 'java.util.List'],
    multi: true,
  },
  {
    id: 46,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The methods for modifying elements are synchronized in which classes? (Select all that apply)',
    options: ['ArrayList', 'LinkedList', 'Stack', 'Vector'],
    answer: ['Stack', 'Vector'],
    multi: true,
  },
  {
    id: 47,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'java.util.Stack is a subclass of ________ (Select all that apply).',
    options: [
      'java.util.ArrayList',
      'java.util.LinkedList',
      'java.util.AbstractList',
      'java.util.Vector',
      'java.util.List',
    ],
    answer: ['java.util.AbstractList', 'java.util.Vector', 'java.util.List'],
    multi: true,
  },
  {
    id: 48,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which data type should you use to store duplicate elements and insert/delete at the beginning of a list?',
    options: ['ArrayList', 'LinkedList', 'Vector', 'Set', 'Stack'],
    answer: ['LinkedList'],
    multi: false,
  },
  {
    id: 49,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The ________ method in the Queue interface retrieves and removes the head, returning null if empty.',
    options: ['poll()', 'remove()', 'peek()', 'element()'],
    answer: ['poll()'],
    multi: false,
  },
  {
    id: 50,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Analyze the PriorityQueue code using a for-each loop (not poll):\nnew PriorityQueue<>(Arrays.asList(60, 10, 50, 30, 40, 20))\nfor (int i: queue) print(i);',
    options: [
      'Displays 60 10 50 30 40 20',
      'Displays 10 20 30 40 50 60',
      'Displays 60 50 40 30 20 10',
      'No guarantee it displays 10 20 30 40 50 60',
    ],
    answer: ['No guarantee it displays 10 20 30 40 50 60'],
    multi: false,
  },
  {
    id: 51,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Analyze the PriorityQueue code using poll() in a while loop:\nnew PriorityQueue<>(Arrays.asList(60, 10, 50, 30, 40, 20))\nwhile (!queue.isEmpty()) print(queue.poll());',
    options: [
      'Displays 60 10 50 30 40 20',
      'Displays 10 20 30 40 50 60',
      'Displays 60 50 40 30 20 10',
      'No guarantee it displays 10 20 30 40 50 60',
    ],
    answer: ['Displays 10 20 30 40 50 60'],
    multi: false,
  },
  {
    id: 52,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The ________ method in the Queue interface retrieves and removes the head, throwing an exception if empty.',
    options: ['poll()', 'remove()', 'peek()', 'element()'],
    answer: ['remove()'],
    multi: false,
  },
  {
    id: 53,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The ________ method in the Queue interface retrieves but does not remove the head, returning null if empty.',
    options: ['poll()', 'remove()', 'peek()', 'element()'],
    answer: ['peek()'],
    multi: false,
  },
  {
    id: 54,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'The ________ method in the Queue interface retrieves but does not remove the head, throwing an exception if empty.',
    options: ['poll()', 'remove()', 'peek()', 'element()'],
    answer: ['element()'],
    multi: false,
  },
  {
    id: 55,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which implement the Queue interface? (Select all that apply)\nA) java.util.LinkedList\nB) java.util.ArrayList\nC) java.util.HashSet\nD) java.util.LinkedHashSet\nE) java.util.PriorityQueue',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['A', 'E'],
    multi: true,
  },
  {
    id: 56,
    chapter: 'Ch.20',
    part: 'Multiple Choice',
    question:
      'Which statements about PriorityQueue are true? (Select all that apply)\nA) Orders elements using Comparable if no Comparator is specified.\nB) Orders elements using a Comparator if one is specified in the constructor.\nC) The priority cannot be changed once created.\nD) The priority cannot be reversed once created.',
    options: ['A', 'B', 'C', 'D'],
    answer: ['A', 'B', 'C', 'D'],
    multi: true,
  },

  // ===================== PART 1: CHAPTER 22 MC =====================
  {
    id: 57,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question: 'Analyzing algorithm efficiency is ________.',
    options: [
      'to measure their actual execution time',
      'to estimate their execution time',
      'to estimate their growth function',
    ],
    answer: ['to estimate their growth function'],
    multi: false,
  },
  {
    id: 58,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'An input that results in the shortest execution time is called the ________.',
    options: ['best-case input', 'worst-case input', 'average-case input'],
    answer: ['best-case input'],
    multi: false,
  },
  {
    id: 59,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'Why is analysis often done for the worst case? (Select all that apply)\nA) Best-case is not representative.\nB) Worst-case shows the algorithm will never be slower than that.\nC) Average-case is difficult because relative probabilities are hard to determine.',
    options: ['A', 'B', 'C'],
    answer: ['A', 'B', 'C'],
    multi: true,
  },
  {
    id: 60,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'On average, if an element is in the list, linear search searches ________.',
    options: [
      'the whole list',
      'half of the list',
      'just one element',
      'one fourth of the list',
    ],
    answer: ['half of the list'],
    multi: false,
  },
  {
    id: 61,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question: 'O(1) is ________.',
    options: [
      'constant time',
      'logarithmic time',
      'linear time',
      'log-linear time',
    ],
    answer: ['constant time'],
    multi: false,
  },
  {
    id: 62,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the Towers of Hanoi algorithm is ________.',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'],
    answer: ['O(2ⁿ)'],
    multi: false,
  },
  {
    id: 63,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the binary search algorithm is ________.',
    options: ['O(nlogn)', 'O(logn)', 'O(n²)', 'O(2ⁿ)'],
    answer: ['O(logn)'],
    multi: false,
  },
  {
    id: 64,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the selection sort algorithm is ________.',
    options: ['O(nlogn)', 'O(n²)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(n²)'],
    multi: false,
  },
  {
    id: 65,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      '________ solves each subproblem only once and stores results to avoid redundant computing.',
    options: [
      'Divide-and-conquer',
      'Dynamic programming',
      'Brute-force',
      'Backtracking',
    ],
    answer: ['Dynamic programming'],
    multi: false,
  },
  {
    id: 66,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the recursive Fibonacci algorithm is ________.',
    options: ['O(nlogn)', 'O(n²)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(2ⁿ)'],
    multi: false,
  },
  {
    id: 67,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the dynamic programming Fibonacci algorithm is ________.',
    options: ['O(n)', 'O(n²)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(n)'],
    multi: false,
  },
  {
    id: 68,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question: "The time complexity for Euclid's algorithm is ________.",
    options: ['O(n)', 'O(n²)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(logn)'],
    multi: false,
  },
  {
    id: 69,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the Sieve of Eratosthenes algorithm is ________.',
    options: ['O(n)', 'O(n^1.5 / logn)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(n^1.5 / logn)'],
    multi: false,
  },
  {
    id: 70,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The time complexity for the closest pair of points problem using divide-and-conquer is ________.',
    options: ['O(n)', 'O(nlogn)', 'O(logn)', 'O(2ⁿ)'],
    answer: ['O(nlogn)'],
    multi: false,
  },
  {
    id: 71,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      '________ divides the problem into non-overlapping subproblems, solves them, then combines the solutions.',
    options: [
      'Divide-and-conquer',
      'Dynamic programming',
      'Brute-force',
      'Backtracking',
    ],
    answer: ['Divide-and-conquer'],
    multi: false,
  },
  {
    id: 72,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The ________ approach searches for a candidate solution incrementally, abandoning it as soon as it cannot be valid.',
    options: [
      'Divide-and-conquer',
      'Dynamic programming',
      'Brute-force',
      'Backtracking',
    ],
    answer: ['Backtracking'],
    multi: false,
  },
  {
    id: 73,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'The gift-wrapping algorithm for finding a convex hull takes ________ time.',
    options: ['O(n)', 'O(nlogn)', 'O(logn)', 'O(n²)'],
    answer: ['O(n²)'],
    multi: false,
  },
  {
    id: 74,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      "Graham's algorithm for finding a convex hull takes ________ time.",
    options: ['O(n)', 'O(nlogn)', 'O(logn)', 'O(n²)'],
    answer: ['O(nlogn)'],
    multi: false,
  },
  {
    id: 75,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'To find a match for a string of size m in a text of size n, the brute-force algorithm takes ________ in the worst case.',
    options: ['O(n)', 'O(m)', 'O(n+m)', 'O(m*n)'],
    answer: ['O(m*n)'],
    multi: false,
  },
  {
    id: 76,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'To find a match for a string of size m in a text of size n, the Boyer-Moore algorithm takes ________ in the worst case.',
    options: ['O(n)', 'O(m)', 'O(n+m)', 'O(m*n)'],
    answer: ['O(m*n)'],
    multi: false,
  },
  {
    id: 77,
    chapter: 'Ch.22',
    part: 'Multiple Choice',
    question:
      'To find a match for a string of size m in a text of size n, the KMP algorithm takes ________ in the worst case.',
    options: ['O(n)', 'O(m)', 'O(n+m)', 'O(m*n)'],
    answer: ['O(n+m)'],
    multi: false,
  },

  // ===================== PART 2: CODE ANALYSIS — CHAPTER 9 =====================
  {
    id: 78,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\nclass TempClass {\n  int i;\n  public void TempClass(int j) {\n    int i = j;\n  }\n}\npublic class C {\n  public static void main(String[] args) {\n    TempClass temp = new TempClass(2);\n  }\n}',
    options: [
      'Compile error: TempClass does not have a default constructor.',
      'Compile error: TempClass does not have a constructor with an int argument.',
      'Compiles fine but does not run because class C is not public.',
      'Compiles and runs fine.',
    ],
    answer: [
      'Compile error: TempClass does not have a constructor with an int argument.',
    ],
    multi: false,
  },
  {
    id: 79,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code (select all that apply):\nclass A {\n  String s;\n  A(String s) { this.s = s; }\n  void print() { System.out.println(s); }\n}\nA a = new A();\na.print();',
    options: [
      'Compile error: class A is not a public class.',
      'Compile error: class A does not have a default constructor.',
      'Compiles and runs fine and prints nothing.',
      'Would compile and run if changed to A a = new A("5").',
    ],
    answer: [
      'Compile error: class A does not have a default constructor.',
      'Would compile and run if changed to A a = new A("5").',
    ],
    multi: true,
  },
  {
    id: 80,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\npublic class Test {\n  int x;\n  public Test(String t) {\n    System.out.println("Test");\n  }\n  public static void main(String[] args) {\n    Test test = new Test();\n    System.out.println(test.x);\n  }\n}',
    options: [
      'Compile error: println cannot be invoked from constructor.',
      'Compile error: x has not been initialized.',
      'Compile error: cannot create an object from the class that defines it.',
      'Compile error: Test does not have a default constructor.',
    ],
    answer: ['Compile error: Test does not have a default constructor.'],
    multi: false,
  },
  {
    id: 81,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\nTest test = null;\nSystem.out.println(test.x);',
    options: [
      'Compile error: test is not initialized.',
      'Compile error: x has not been initialized.',
      'Compile error: cannot create an object from the defining class.',
      'Compile error: Test does not have a default constructor.',
      'Runtime NullPointerException because test is null.',
    ],
    answer: ['Runtime NullPointerException because test is null.'],
    multi: false,
  },
  {
    id: 82,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\npublic static void main(String[] args) {\n  double radius;\n  final double PI = 3.15169;\n  double area = radius * radius * PI;\n  System.out.println("Area is " + area);\n}',
    options: [
      'Compile error: radius is not initialized.',
      'Compile error: constant PI is defined inside a method.',
      'Runtime error: radius is not initialized.',
      'Compiles and runs fine.',
    ],
    answer: ['Compile error: radius is not initialized.'],
    multi: false,
  },
  {
    id: 83,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Which of the following creates an object of the Date class?\nA: new java.util.Date(); (no reference stored)\nB: java.util.Date date = new java.util.Date();',
    options: ['A only.', 'B only.', 'Neither.', 'Both A and B.'],
    answer: ['Both A and B.'],
    multi: false,
  },
  {
    id: 84,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What is the output of the SECOND println in main?\npublic Foo() { i++; s++; } // i is instance, s is static\n// f1 is created, then f2 is created\nSystem.out.println("f2.i is " + f2.i + " f2.s is " + f2.s);',
    options: [
      'f2.i is 1 f2.s is 1',
      'f2.i is 1 f2.s is 2',
      'f2.i is 2 f2.s is 2',
      'f2.i is 2 f2.s is 1',
    ],
    answer: ['f2.i is 1 f2.s is 2'],
    multi: false,
  },
  {
    id: 85,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What code may be placed in the blank without causing syntax or runtime errors?\npublic class Test {\n  java.util.Date date;\n  public static void main(String[] args) {\n    Test test = new Test();\n    System.out.println(________);\n  }\n}',
    options: ['test.date', 'date', 'test.date.toString()', 'date.toString()'],
    answer: ['test.date'],
    multi: false,
  },
  {
    id: 86,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\npublic static void main(String[] args) {\n  int n = 2;\n  xMethod(n);\n  System.out.println("n is " + n);\n}\nvoid xMethod(int n) { n++; }',
    options: [
      'Compile error: xMethod does not return a value.',
      'Compile error: xMethod is not declared static.',
      'Prints n is 1.',
      'Prints n is 2.',
      'Prints n is 3.',
    ],
    answer: ['Compile error: xMethod is not declared static.'],
    multi: false,
  },
  {
    id: 87,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What is the output of the THIRD println in main?\npublic Foo() { i++; s++; } // i is instance, s is static\n// f1, f2, f3 are each created in sequence\nSystem.out.println("f3.i is " + f3.i + " f3.s is " + f3.s);',
    options: [
      'f3.i is 1 f3.s is 1',
      'f3.i is 1 f3.s is 2',
      'f3.i is 1 f3.s is 3',
      'f3.i is 3 f3.s is 1',
      'f3.i is 3 f3.s is 3',
    ],
    answer: ['f3.i is 1 f3.s is 3'],
    multi: false,
  },
  {
    id: 88,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\nclass NClass {\n  int t;\n  private NClass() {}\n}\nNClass nc = new NClass();\nnc.t = nc.t++;',
    options: [
      'Compile error: NClass has a private constructor.',
      'Compile error: wrong parameter list in the main method.',
      'Runtime error: t has no initial value.',
      'Compiles and runs fine.',
    ],
    answer: ['Compile error: NClass has a private constructor.'],
    multi: false,
  },
  {
    id: 89,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\npublic class Test {\n  private int t;\n  public static void main(String[] args) {\n    int x;\n    System.out.println(t);\n  }\n}',
    options: [
      't is not initialized — error.',
      't is private and cannot be accessed in main.',
      't is non-static and cannot be referenced in a static context.',
      'x is not initialized — error.',
      'Compiles and runs fine.',
    ],
    answer: ['t is non-static and cannot be referenced in a static context.'],
    multi: false,
  },
  {
    id: 90,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze and choose the best answer:\npublic class Foo {\n  private int x;\n  public static void main(String[] args) {\n    Foo foo = new Foo();\n    System.out.println(foo.x);\n  }\n}',
    options: [
      'Since x is private, it cannot be accessed from foo.',
      'Since x is in the class Foo, it can be accessed without creating an object.',
      'Since x is an instance variable, it cannot be used directly in main, but it can be accessed through an object such as foo.',
      'You cannot create a self-referenced object.',
    ],
    answer: [
      'Since x is an instance variable, it cannot be used directly in main, but it can be accessed through an object such as foo.',
    ],
    multi: false,
  },
  {
    id: 91,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What is the output for the FIRST print statement?\nstatic int i = 0; static int j = 0;\nIn main: int i = 2; int k = 3;\n{ int j = 3; System.out.println("i + j is " + i + j); }',
    options: ['i + j is 5', 'i + j is 6', 'i + j is 22', 'i + j is 23'],
    answer: ['i + j is 23'],
    multi: false,
  },
  {
    id: 92,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What is the output for the SECOND print statement?\nstatic int i = 0; static int j = 0;\nIn main: int i = 2; local j = 3 only in inner block; k = i + j after block;\nSystem.out.println("k is " + k);',
    options: ['k is 0', 'k is 1', 'k is 2', 'k is 3'],
    answer: ['k is 2'],
    multi: false,
  },
  {
    id: 93,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'What is the output for the THIRD print statement?\nstatic int j = 0; local j = 3 only in inner block;\nSystem.out.println("j is " + j);',
    options: ['j is 0', 'j is 1', 'j is 2', 'j is 3'],
    answer: ['j is 0'],
    multi: false,
  },
  {
    id: 94,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\nclass Circle {\n  private double radius;\n  public Circle(double radius) {\n    radius = radius;\n  }\n}',
    options: [
      'Compile error: no main method.',
      "Compiles, but the object will always have radius 0 because 'this' keyword is missing.",
      'Compile error: cannot assign radius to radius.',
      'Compile error: Circle does not have a default constructor.',
    ],
    answer: [
      "Compiles, but the object will always have radius 0 because 'this' keyword is missing.",
    ],
    multi: false,
  },
  {
    id: 95,
    chapter: 'Ch.9',
    part: 'Code Analysis',
    question:
      'Which can be placed in the blank?\npublic class Test {\n  private int id;\n  public void m1() {\n    ________.id = 45;\n  }\n}',
    options: ['this', 'Test', 'self', 'This'],
    answer: ['this'],
    multi: false,
  },

  // ===================== PART 2: CODE ANALYSIS — CHAPTER 18 =====================
  {
    id: 96,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'Analyze the following recursive method:\npublic static long factorial(int n) {\n  return n * factorial(n - 1);\n}',
    options: [
      'factorial(0) returns 0.',
      'factorial(1) returns 1.',
      'factorial(2) returns 2.',
      'factorial(3) returns 6.',
      'Runs infinitely and causes a StackOverflowError.',
    ],
    answer: ['Runs infinitely and causes a StackOverflowError.'],
    multi: false,
  },
  {
    id: 97,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question: 'How many times is the fib method invoked for fib(5)?',
    options: ['14', '15', '25', '31', '32'],
    answer: ['15'],
    multi: false,
  },
  {
    id: 98,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'What is the return value for xMethod(4)?\nstatic int xMethod(int n) {\n  if (n == 1) return 1;\n  else return n + xMethod(n - 1);\n}',
    options: ['12', '11', '10', '9'],
    answer: ['10'],
    multi: false,
  },
  {
    id: 99,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'Analyze the following code:\npublic static void xMethod(int[] x, int length) {\n  System.out.print(" " + x[length - 1]);\n  xMethod(x, length - 1);\n}\n// int[] x = {1,2,3,4,5}; xMethod(x, 5);',
    options: [
      'Displays 1 2 3 4 5.',
      'Displays 1 2 3 4 5 then raises ArrayIndexOutOfBoundsException.',
      'Displays 5 4 3 2 1.',
      'Displays 5 4 3 2 1 then raises ArrayIndexOutOfBoundsException.',
    ],
    answer: ['Displays 5 4 3 2 1 then raises ArrayIndexOutOfBoundsException.'],
    multi: false,
  },
  {
    id: 100,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'In the following method, what is the base case?\nstatic int xMethod(int n) {\n  if (n == 1) return 1;\n  else return n + xMethod(n - 1);\n}',
    options: [
      'n is 1.',
      'n is greater than 1.',
      'n is less than 1.',
      'No base case.',
    ],
    answer: ['n is 1.'],
    multi: false,
  },
  {
    id: 101,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'Show the output of:\nSystem.out.println(f2(2, 0));\npublic static int f2(int n, int result) {\n  if (n == 0) return 0;\n  else return f2(n - 1, n + result);\n}',
    options: ['0', '1', '2', '3'],
    answer: ['0'],
    multi: false,
  },
  {
    id: 102,
    chapter: 'Ch.18',
    part: 'Code Analysis',
    question:
      'Analyze Program A:\npublic static void xMethod(int length) {\n  while (length > 1) {\n    System.out.print((length - 1) + " ");\n    xMethod(length - 1);\n  }\n}\n// Called with xMethod(5)',
    options: [
      'Produces output 5 4 3 2 1.',
      'Produces output 1 2 3 4 5.',
      'Produces output 4 3 2 1.',
      'Produces output 1 2 3 4.',
      'Prints 4 3 2 1 then 1 1 1... infinitely.',
    ],
    answer: ['Prints 4 3 2 1 then 1 1 1... infinitely.'],
    multi: false,
  },

  // ===================== PART 2: CODE ANALYSIS — CHAPTER 20 =====================
  {
    id: 103,
    chapter: 'Ch.20',
    part: 'Code Analysis',
    question:
      'Suppose list is a LinkedList with 1 million int values. Which code fragment runs faster?\nA: for (int i = 0; i < list.size(); i++) sum += list.get(i);\nB: for (int i: list) sum += i;',
    options: [
      'Code A runs faster than B.',
      'Code B runs faster than A.',
      'Code A and B run at the same speed.',
    ],
    answer: ['Code B runs faster than A.'],
    multi: false,
  },
  {
    id: 104,
    chapter: 'Ch.20',
    part: 'Code Analysis',
    question:
      'Which method do you use to test if an element is in a set or list named x?',
    options: [
      '(element instanceof List) || (element instanceof Set)',
      'x.in(element)',
      'x.contain(element)',
      'x.contains(element)',
      'x.include(element)',
    ],
    answer: ['x.contains(element)'],
    multi: false,
  },
  {
    id: 105,
    chapter: 'Ch.20',
    part: 'Code Analysis',
    question:
      'What is list after the following code?\nArrayList<Integer> list = new ArrayList<>();\nlist.add(1); list.add(2); list.add(3); list.add(4); list.add(5);\nlist.remove(2);\nSystem.out.println(list);',
    options: [
      '[1, 2, 3, 4, 5]',
      '[2, 3, 4, 5]',
      '[1, 3, 4, 5]',
      '[1, 2, 4, 5]',
      '[1, 2, 3, 4]',
    ],
    answer: ['[1, 2, 4, 5]'],
    multi: false,
  },
  {
    id: 106,
    chapter: 'Ch.20',
    part: 'Code Analysis',
    question:
      'What is the printout?\nList<String> list = new ArrayList<>();\nlist.add("A"); list.add("B"); list.add("C"); list.add("D");\nfor (int i = 0; i < list.size(); i++)\n  System.out.print(list.remove(i));',
    options: ['ABCD', 'AB', 'AC', 'AD', 'ABC'],
    answer: ['AC'],
    multi: false,
  },
  {
    id: 107,
    chapter: 'Ch.20',
    part: 'Code Analysis',
    question:
      'ArrayList x contains [Beijing, Singapore, Tokyo]. Which cause runtime errors? (Select all that apply)\nA) x.get(2)\nB) x.set(3, "New York")\nC) x.get(3)\nD) x.remove(3)\nE) x.size()',
    options: ['A', 'B', 'C', 'D', 'E'],
    answer: ['B', 'C', 'D'],
    multi: true,
  },

  // ===================== PART 2: CODE ANALYSIS — CHAPTER 22 =====================
  {
    id: 108,
    chapter: 'Ch.22',
    part: 'Code Analysis',
    question:
      'Which of the following complexities is O(nlogn)? (Select all that apply)\nA) 300n + 400n²\nB) 23nlogn + 50\nC) 45n + 45nlogn + 503\nD) n³ + nlogn',
    options: ['A', 'B', 'C', 'D'],
    answer: ['B', 'C'],
    multi: true,
  },
  {
    id: 109,
    chapter: 'Ch.22',
    part: 'Code Analysis',
    question:
      'What is the number of iterations in the following loop?\nint count = 5;\nwhile (count < n) { count = count + 3; }',
    options: ['n - 5', 'n - 3', 'n/3 - 1', '(n-5)/3', 'ceiling of (n-5)/3'],
    answer: ['ceiling of (n-5)/3'],
    multi: false,
  },

  // ===================== PART 3: CHECKPOINT — CHAPTER 18 =====================
  {
    id: 110,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question: 'What is a recursive method? What is infinite recursion?',
    options: [
      'A recursive method calls another method; infinite recursion is when two methods call each other forever.',
      'A recursive method calls itself; infinite recursion is when it never stops because it never reaches a base case.',
      'A recursive method has multiple return statements; infinite recursion causes an immediate stack overflow.',
      'A recursive method is any method with a loop; infinite recursion is an infinite loop.',
    ],
    answer: [
      'A recursive method calls itself; infinite recursion is when it never stops because it never reaches a base case.',
    ],
    multi: false,
  },
  {
    id: 111,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question:
      'What is the output of:\npublic static int xMethod(int n) {\n  if (n == 1) return 1;\n  else return n + xMethod(n - 1);\n}\nSystem.out.println("Sum is " + xMethod(5));',
    options: ['Sum is 10', 'Sum is 15', 'Sum is 12', 'Sum is 20'],
    answer: ['Sum is 15'],
    multi: false,
  },
  {
    id: 112,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question:
      'What is the output of:\npublic static void xMethod(int n) {\n  if (n > 0) {\n    System.out.print(n % 10);\n    xMethod(n / 10);\n  }\n}\nCalled with xMethod(1234567);',
    options: ['1234567', '7654321', '1357', '7531'],
    answer: ['7654321'],
    multi: false,
  },
  {
    id: 113,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question:
      'What is the output of this program?\npublic static void xMethod(int n) {\n  if (n > 0) {\n    System.out.print(n + " ");\n    xMethod(n - 1);\n  }\n}\nCalled with xMethod(5);',
    options: ['1 2 3 4 5', '5 4 3 2 1', '5 5 5 5 5', '1 1 1 1 1'],
    answer: ['5 4 3 2 1'],
    multi: false,
  },
  {
    id: 114,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question:
      'What is the output of this program?\npublic static void xMethod(int n) {\n  if (n > 0) {\n    xMethod(n - 1);\n    System.out.print(n + " ");\n  }\n}\nCalled with xMethod(5);',
    options: ['1 2 3 4 5', '5 4 3 2 1', '5 5 5 5 5', '1 1 1 1 1'],
    answer: ['1 2 3 4 5'],
    multi: false,
  },
  {
    id: 115,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question: 'What are the characteristics of recursive methods?',
    options: [
      'They must always have a return value and call themselves exactly once.',
      'They have one or more base cases to stop recursion; every recursive call reduces the problem toward the base case.',
      'They run faster than iterative methods and use less memory.',
      'They must have a loop inside the method body.',
    ],
    answer: [
      'They have one or more base cases to stop recursion; every recursive call reduces the problem toward the base case.',
    ],
    multi: false,
  },
  {
    id: 116,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question: 'What is a recursive helper method?',
    options: [
      'A method that handles exceptions in a recursive method.',
      'An overloaded method with additional parameters.',
      'A method that converts recursion to iteration.',
      'A static utility method used inside recursion.',
    ],
    answer: ['An overloaded method with additional parameters.'],
    multi: false,
  },
  {
    id: 117,
    chapter: 'Ch.18',
    part: 'Checkpoint',
    question: 'What is a cause for a stack-overflow exception?',
    options: [
      'Using too many local variables in a single method.',
      'When a recursive method is invoked so many times the stack space is exhausted.',
      'Calling System.exit() inside a recursive method.',
      'When an array index goes out of bounds inside recursion.',
    ],
    answer: [
      'When a recursive method is invoked so many times the stack space is exhausted.',
    ],
    multi: false,
  },

  // ===================== PART 3: CHECKPOINT — CHAPTER 20 =====================
  {
    id: 118,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question: 'What is a data structure?',
    options: [
      'A primitive variable that stores data.',
      'A collection of data organized in some fashion; an object that stores other objects, referred to as data or elements.',
      'A method that sorts and organizes data.',
      'A design pattern for managing class hierarchies.',
    ],
    answer: [
      'A collection of data organized in some fashion; an object that stores other objects, referred to as data or elements.',
    ],
    multi: false,
  },
  {
    id: 119,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question: 'Can a collection object be cloned and serialized?',
    options: [
      'No, collection objects cannot be cloned or serialized.',
      'Yes, but only ArrayList supports cloning.',
      'Yes. Concrete classes of Set, List, and Map implement the clone() method in the Cloneable interface.',
      'Only serialization is supported, not cloning.',
    ],
    answer: [
      'Yes. Concrete classes of Set, List, and Map implement the clone() method in the Cloneable interface.',
    ],
    multi: false,
  },
  {
    id: 120,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What method do you use to add all elements from one collection to another?',
    options: [
      'addCollection(Collection c)',
      'addAll(Collection c)',
      'append(Collection c)',
      'insertAll(Collection c)',
    ],
    answer: ['addAll(Collection c)'],
    multi: false,
  },
  {
    id: 121,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question: 'How do you obtain an iterator from a collection object?',
    options: [
      'Call getIterator() on the collection.',
      'Call iterator() on the collection — the Collection interface extends Iterable.',
      'Call newIterator() on the collection.',
      'Use the Iterator constructor with the collection as argument.',
    ],
    answer: [
      'Call iterator() on the collection — the Collection interface extends Iterable.',
    ],
    multi: false,
  },
  {
    id: 122,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question: 'What method do you use to obtain an element from an iterator?',
    options: ['get()', 'next()', 'current()', 'peek()'],
    answer: ['next()'],
    multi: false,
  },
  {
    id: 123,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'Can you use a foreach loop to traverse the elements in any instance of Collection?',
    options: [
      'No, only ArrayList supports foreach.',
      'Yes, because Collection extends Iterable.',
      'Only if the collection is sorted first.',
      'Only LinkedList and ArrayList support foreach.',
    ],
    answer: ['Yes, because Collection extends Iterable.'],
    multi: false,
  },
  {
    id: 124,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'When using a foreach loop on a collection, do you need to explicitly call next() or hasNext()?',
    options: [
      'Yes, you must explicitly call both.',
      'Yes, but only hasNext().',
      'No, they are implicitly used in a foreach loop.',
      'Yes, but only next().',
    ],
    answer: ['No, they are implicitly used in a foreach loop.'],
    multi: false,
  },
  {
    id: 125,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'Can you use the forEach method on any instance of Collection? Where is forEach defined?',
    options: [
      'No, forEach is only in List.',
      'Yes. forEach is defined in the Iterable interface, which is a super interface for Collection.',
      'Yes. forEach is defined in the Collection interface directly.',
      'No, forEach requires a Stream object.',
    ],
    answer: [
      'Yes. forEach is defined in the Iterable interface, which is a super interface for Collection.',
    ],
    multi: false,
  },
  {
    id: 126,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What are the differences between Comparable and Comparator? In which packages are they?',
    options: [
      'They are identical; both are in java.util.',
      'Comparable (java.lang) has compareTo for natural ordering. Comparator (java.util) has compare for external/flexible ordering.',
      'Comparable is in java.util; Comparator is in java.lang.',
      'Comparable uses compare(); Comparator uses compareTo().',
    ],
    answer: [
      'Comparable (java.lang) has compareTo for natural ordering. Comparator (java.util) has compare for external/flexible ordering.',
    ],
    multi: false,
  },
  {
    id: 127,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'Which method performs binary search for an ArrayList or LinkedList? Which for an array of strings?',
    options: [
      'List.binarySearch() for lists; String.binarySearch() for arrays.',
      'Collections.binarySearch(list, key) for lists; Arrays.binarySearch(Object[], key) for arrays.',
      'Arrays.binarySearch() for both lists and arrays.',
      'Collections.sort() enables binary search for both.',
    ],
    answer: [
      'Collections.binarySearch(list, key) for lists; Arrays.binarySearch(Object[], key) for arrays.',
    ],
    multi: false,
  },
  {
    id: 128,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'Write a statement to find the largest element in an array of comparable objects named arrayObject.',
    options: [
      'Arrays.max(arrayObject)',
      'Collections.max(arrayObject)',
      'Collections.max(Arrays.asList(arrayObject))',
      'Arrays.sort(arrayObject)[arrayObject.length - 1]',
    ],
    answer: ['Collections.max(Arrays.asList(arrayObject))'],
    multi: false,
  },
  {
    id: 129,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'Is java.util.Queue a subinterface of Collection, Set, or List? Does LinkedList implement Queue?',
    options: [
      'Queue is a subinterface of List; LinkedList does not implement Queue.',
      'Queue is a subinterface of Collection; LinkedList does implement Queue.',
      'Queue is a subinterface of Set; LinkedList implements Queue.',
      'Queue is a standalone interface; LinkedList does not implement it.',
    ],
    answer: [
      'Queue is a subinterface of Collection; LinkedList does implement Queue.',
    ],
    multi: false,
  },
  {
    id: 130,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'How do you create a priority queue that reverses the natural order of the elements?',
    options: [
      'new PriorityQueue(initialCapacity, Collections.reverseOrder())',
      'new PriorityQueue(initialCapacity, Comparator.reverse())',
      'new PriorityQueue().reverse()',
      'Collections.reverse(new PriorityQueue())',
    ],
    answer: ['new PriorityQueue(initialCapacity, Collections.reverseOrder())'],
    multi: false,
  },
  {
    id: 131,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'By default, how are elements ordered in a PriorityQueue? Is the element with the least value assigned the highest priority?',
    options: [
      'Ordered by insertion order; no special priority.',
      'Ordered in natural order using compareTo; YES, least value = highest priority.',
      'Ordered in reverse natural order; greatest value = highest priority.',
      'Ordered randomly; priority is assigned at insertion.',
    ],
    answer: [
      'Ordered in natural order using compareTo; YES, least value = highest priority.',
    ],
    multi: false,
  },
  {
    id: 132,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What are the differences between ArrayList and LinkedList? Which should you use to insert/delete at the beginning?',
    options: [
      'They are identical in performance; use either.',
      'ArrayList is efficient for retrieving elements and adding/removing at the end. LinkedList is efficient for adding/removing anywhere. Use LinkedList for inserting/deleting at the beginning.',
      'LinkedList is efficient only for searching; use ArrayList for insertions.',
      'ArrayList is faster for all operations; use ArrayList.',
    ],
    answer: [
      'ArrayList is efficient for retrieving elements and adding/removing at the end. LinkedList is efficient for adding/removing anywhere. Use LinkedList for inserting/deleting at the beginning.',
    ],
    multi: false,
  },
  {
    id: 133,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What is the output?\nList<String> list = Arrays.asList("yellow","red","green","blue");\nCollections.reverse(list);\nSystem.out.println(list);',
    options: [
      '[yellow, red, green, blue]',
      '[blue, green, red, yellow]',
      '[red, yellow, blue, green]',
      '[green, blue, yellow, red]',
    ],
    answer: ['[blue, green, red, yellow]'],
    multi: false,
  },
  {
    id: 134,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What is the output?\nList<String> list1 = Arrays.asList("yellow","red","green","blue");\nList<String> list2 = Arrays.asList("white","black");\nCollections.copy(list1, list2);\nSystem.out.println(list1);',
    options: [
      '[white, black, green, blue]',
      '[yellow, red, green, blue, white, black]',
      '[white, black]',
      '[yellow, red, white, black]',
    ],
    answer: ['[white, black, green, blue]'],
    multi: false,
  },
  {
    id: 135,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What is the output?\nCollection<String> c1 = Arrays.asList("red","cyan");\nCollection<String> c2 = Arrays.asList("red","blue");\nCollection<String> c3 = Arrays.asList("pink","tan");\nSystem.out.println(Collections.disjoint(c1, c2));\nSystem.out.println(Collections.disjoint(c1, c3));',
    options: ['true / true', 'false / true', 'true / false', 'false / false'],
    answer: ['false / true'],
    multi: false,
  },
  {
    id: 136,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'What is the output?\nCollection<String> collection = Arrays.asList("red","cyan","red");\nSystem.out.println(Collections.frequency(collection, "red"));',
    options: ['1', '2', '3', '0'],
    answer: ['2'],
    multi: false,
  },
  {
    id: 137,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'How do you add and remove elements from a list? How do you traverse a list in both directions?',
    options: [
      'Use push/pop to add/remove; use a for loop to traverse.',
      'Use add/remove methods; use listIterator() which allows bi-directional traversal.',
      'Use insert/delete methods; use iterator() for bi-directional traversal.',
      'Use append/trim methods; use forEach for bi-directional traversal.',
    ],
    answer: [
      'Use add/remove methods; use listIterator() which allows bi-directional traversal.',
    ],
    multi: false,
  },
  {
    id: 138,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question: 'How are modifying methods different in Vector vs ArrayList?',
    options: [
      'They are identical in all ways.',
      "Vector's methods for accessing and modifying elements are synchronized; ArrayList's are not.",
      "ArrayList's methods are synchronized; Vector's are not.",
      'Vector uses generics; ArrayList does not.',
    ],
    answer: [
      "Vector's methods for accessing and modifying elements are synchronized; ArrayList's are not.",
    ],
    multi: false,
  },
  {
    id: 139,
    chapter: 'Ch.20',
    part: 'Checkpoint',
    question:
      'How do you add a new element to a Stack? How do you remove an element from a Stack?',
    options: [
      'Use add() to add and remove() to remove.',
      'Use push() to add and pop() to remove.',
      'Use enqueue() to add and dequeue() to remove.',
      'Use insert() to add and delete() to remove.',
    ],
    answer: ['Use push() to add and pop() to remove.'],
    multi: false,
  },

  // ===================== PART 3: CHECKPOINT — CHAPTER 22 =====================
  {
    id: 140,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'Why is a constant factor ignored in Big O notation? Why is a non-dominating term ignored?',
    options: [
      'Constants and small terms are too difficult to calculate.',
      'Constants have no impact on the growth rate; non-dominating terms grow much slower than the dominating term as input size grows.',
      'They are only ignored for simplicity; they do actually matter for large inputs.',
      'Both constants and non-dominating terms are always equal to zero.',
    ],
    answer: [
      'Constants have no impact on the growth rate; non-dominating terms grow much slower than the dominating term as input size grows.',
    ],
    multi: false,
  },
  {
    id: 141,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question: 'What is the Big O order of (n² + 1)² / n?',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(n⁴)'],
    answer: ['O(n³)'],
    multi: false,
  },
  {
    id: 142,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question: 'What is the Big O order of (n² + log₂n)² / n?',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(n⁴)'],
    answer: ['O(n³)'],
    multi: false,
  },
  {
    id: 143,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question: 'What is the Big O order of n³ + 100n² + n?',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(n⁴)'],
    answer: ['O(n³)'],
    multi: false,
  },
  {
    id: 144,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question: 'What is the Big O order of 2ⁿ + 100n² + 45n?',
    options: ['O(n²)', 'O(n³)', 'O(2ⁿ)', 'O(nlogn)'],
    answer: ['O(2ⁿ)'],
    multi: false,
  },
  {
    id: 145,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      "How many stars are displayed when n=10 in:\nfor (int i = 0; i < n; i++) { print('*'); }\nWhat is the Big O?",
    options: [
      '10 stars; O(n)',
      '100 stars; O(n²)',
      '1000 stars; O(n³)',
      '20 stars; O(2n)',
    ],
    answer: ['10 stars; O(n)'],
    multi: false,
  },
  {
    id: 146,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'How many stars are displayed when n=10 in a double nested loop (each 0 to n)? What is the Big O?',
    options: [
      '10 stars; O(n)',
      '100 stars; O(n²)',
      '1000 stars; O(n³)',
      '20 stars; O(2n)',
    ],
    answer: ['100 stars; O(n²)'],
    multi: false,
  },
  {
    id: 147,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'What is the Big O time complexity of a triple nested loop (k, i, j all from 0 to n)?',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)'],
    answer: ['O(n³)'],
    multi: false,
  },
  {
    id: 148,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'What is the Big O of: outer loop k from 0 to 10 (fixed), inner double loop i and j from 0 to n?',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(10n)'],
    answer: ['O(n²)'],
    multi: false,
  },
  {
    id: 149,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'What is the Big O of:\npublic static void mB(int n) {\n  for (int i = 0; i < n; i++)\n    for (int j = 0; j < i; j++)\n      System.out.print(Math.random());\n}',
    options: ['O(n)', 'O(n²)', 'O(n³)', 'O(logn)'],
    answer: ['O(n²)'],
    multi: false,
  },
  {
    id: 150,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'Why is the recursive Fibonacci algorithm inefficient but the non-recursive one efficient?',
    options: [
      'The recursive version uses more variables, slowing it down.',
      'The recursive version has overlapping subproblems causing redundant work; the non-recursive (dynamic programming) version avoids this.',
      'The non-recursive version uses faster hardware instructions.',
      'The recursive version always runs in O(2ⁿ) regardless of input.',
    ],
    answer: [
      'The recursive version has overlapping subproblems causing redundant work; the non-recursive (dynamic programming) version avoids this.',
    ],
    multi: false,
  },
  {
    id: 151,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'What is an O(1) algorithm for computing the sum of numbers from n1 to n2 (n1 < n2)?',
    options: [
      'int sum = 0; for (int i = n1; i <= n2; i++) sum += i;',
      'int sum = n2 * (n2 + 1) / 2 - n1 * (n1 - 1) / 2;',
      'int sum = (n1 + n2) * 2;',
      'int sum = n2 - n1;',
    ],
    answer: ['int sum = n2 * (n2 + 1) / 2 - n1 * (n1 - 1) / 2;'],
    multi: false,
  },
  {
    id: 152,
    chapter: 'Ch.22',
    part: 'Checkpoint',
    question:
      'If you generalize the Eight Queens problem to the n-Queens problem on an n×n chessboard, what is the complexity?',
    options: ['O(n²)', 'O(nlogn)', 'O(n!)', 'O(2ⁿ)'],
    answer: ['O(n!)'],
    multi: false,
  },
];

const CHAPTERS = ['All', 'Ch.9', 'Ch.18', 'Ch.20', 'Ch.22'];
const PARTS = ['All', 'Multiple Choice', 'Code Analysis', 'Checkpoint'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  return [...a].sort().every((v, i) => v === [...b].sort()[i]);
}

export default function StudyTool() {
  const [screen, setScreen] = useState('home');
  const [chapterFilter, setChapterFilter] = useState('All');
  const [partFilter, setPartFilter] = useState('All');
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState([]);

  const filteredCount = allQuestions.filter(
    (q) =>
      (chapterFilter === 'All' || q.chapter === chapterFilter) &&
      (partFilter === 'All' || q.part === partFilter)
  ).length;

  const startQuiz = () => {
    const filtered = allQuestions.filter(
      (q) =>
        (chapterFilter === 'All' || q.chapter === chapterFilter) &&
        (partFilter === 'All' || q.part === partFilter)
    );
    if (!filtered.length) return;
    setQuestions(shuffle(filtered));
    setCurrent(0);
    setSelected([]);
    setSubmitted(false);
    setScore(0);
    setResults([]);
    setScreen('quiz');
  };

  const q = questions[current];

  const toggleOption = (opt) => {
    if (submitted) return;
    if (q.multi)
      setSelected((p) =>
        p.includes(opt) ? p.filter((x) => x !== opt) : [...p, opt]
      );
    else setSelected([opt]);
  };

  const submitAnswer = () => {
    if (!selected.length) return;
    const correct = arraysEqual(selected, q.answer);
    setResults((r) => [...r, { q, selected: [...selected], correct }]);
    if (correct) setScore((s) => s + 1);
    setSubmitted(true);
  };

  const nextQuestion = () => {
    if (current + 1 >= questions.length) setScreen('results');
    else {
      setCurrent((c) => c + 1);
      setSelected([]);
      setSubmitted(false);
    }
  };

  const optClass = (opt) => {
    if (!submitted) return selected.includes(opt) ? 'opt sel' : 'opt unsel';
    const inAns = q.answer.includes(opt);
    const inSel = selected.includes(opt);
    if (inAns) return 'opt correct';
    if (inSel) return 'opt wrong';
    return 'opt dim';
  };

  const isCorrect = submitted && arraysEqual(selected, q.answer);
  const pct =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const chCounts = CHAPTERS.slice(1).map((c) => ({
    ch: c,
    count: allQuestions.filter((q) => q.chapter === c).length,
  }));

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        background: '#0d1117',
        minHeight: '100vh',
        color: '#e6edf3',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .btn-primary { width:100%; padding:15px; font-size:15px; font-family:'Space Grotesk',sans-serif; font-weight:700; background:linear-gradient(135deg,#f0a500,#d47f00); color:#0d1117; border:none; border-radius:8px; cursor:pointer; transition:opacity 0.15s; }
        .btn-primary:hover { opacity:0.88; }
        .btn-primary:disabled { opacity:0.3; cursor:not-allowed; }
        .btn-ghost { padding:12px 20px; font-size:13px; font-family:'IBM Plex Mono',monospace; background:transparent; color:#8b949e; border:1px solid #30363d; border-radius:8px; cursor:pointer; transition:all 0.15s; white-space:nowrap; }
        .btn-ghost:hover { border-color:#8b949e; color:#e6edf3; }
        .chip { padding:6px 14px; border-radius:20px; border:1px solid #30363d; background:#161b22; cursor:pointer; font-size:12px; font-family:'IBM Plex Mono',monospace; color:#8b949e; transition:all 0.15s; }
        .chip.active { border-color:#f0a500; color:#f0a500; background:rgba(240,165,0,0.07); }
        .chip:hover:not(.active) { border-color:#58a6ff; color:#58a6ff; }
        .opt { width:100%; text-align:left; padding:12px 15px; border-radius:8px; cursor:pointer; font-size:13px; font-family:'IBM Plex Mono',monospace; transition:all 0.15s; line-height:1.6; }
        .opt.unsel { border:1px solid #30363d; background:#161b22; color:#c9d1d9; }
        .opt.unsel:hover { border-color:#58a6ff; background:rgba(88,166,255,0.05); }
        .opt.sel { border:2px solid #f0a500; background:rgba(240,165,0,0.07); color:#f5c842; }
        .opt.correct { border:2px solid #3fb950; background:rgba(63,185,80,0.07); color:#3fb950; }
        .opt.wrong { border:2px solid #f85149; background:rgba(248,81,73,0.07); color:#f85149; }
        .opt.dim { border:1px solid #21262d; background:#0d1117; color:#484f58; }
        .code-block { background:#161b22; border:1px solid #30363d; border-radius:8px; padding:13px 15px; white-space:pre-wrap; font-size:12px; line-height:1.7; color:#79c0ff; margin-top:10px; }
        .tag { font-size:11px; padding:3px 10px; border-radius:20px; font-family:'IBM Plex Mono',monospace; }
        .card { background:#161b22; border:1px solid #30363d; border-radius:12px; padding:22px; }
        .label { font-size:11px; color:#8b949e; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:10px; }
        .progress { height:3px; background:#21262d; border-radius:2px; overflow:hidden; }
        .progress-fill { height:100%; background:linear-gradient(90deg,#f0a500,#58a6ff); border-radius:2px; transition:width 0.4s; }
        .ritem { display:flex; gap:10px; padding:11px 13px; border-radius:8px; margin-bottom:8px; }
        .ritem.ok { background:#0c2118; border:1px solid #1a4731; }
        .ritem.bad { background:#1e0f0f; border:1px solid #3c1212; }
      `}</style>

      {screen === 'home' && (
        <div style={{ maxWidth: 620, margin: '0 auto', padding: '52px 24px' }}>
          <div
            style={{
              fontSize: 11,
              color: '#58a6ff',
              letterSpacing: 2,
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            CS 3305 · Data Structures
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 32,
              fontWeight: 700,
              color: '#f0a500',
              marginBottom: 6,
            }}
          >
            Midterm Study Tool
          </h1>
          <p style={{ color: '#8b949e', fontSize: 14, marginBottom: 32 }}>
            {allQuestions.length} questions · All chapters · Parts 1, 2 & 3
          </p>

          <div className="card" style={{ marginBottom: 16 }}>
            <div className="label">Filter by Chapter</div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                marginBottom: 20,
              }}
            >
              {CHAPTERS.map((c) => (
                <button
                  key={c}
                  className={`chip ${chapterFilter === c ? 'active' : ''}`}
                  onClick={() => setChapterFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="label">Filter by Question Type</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {PARTS.map((p) => (
                <button
                  key={p}
                  className={`chip ${partFilter === p ? 'active' : ''}`}
                  onClick={() => setPartFilter(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '13px 18px',
              background: '#161b22',
              border: '1px solid #30363d',
              borderRadius: 8,
              marginBottom: 18,
            }}
          >
            <span style={{ fontSize: 13, color: '#8b949e' }}>
              Questions matching filters
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#f0a500',
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              {filteredCount}
            </span>
          </div>

          <button
            className="btn-primary"
            disabled={filteredCount === 0}
            onClick={startQuiz}
          >
            Start Quiz →
          </button>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 8,
              marginTop: 20,
            }}
          >
            {chCounts.map(({ ch, count }) => (
              <div
                key={ch}
                style={{
                  padding: '11px 15px',
                  background: '#0d1117',
                  border: '1px solid #21262d',
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#e6edf3',
                    marginBottom: 2,
                  }}
                >
                  {ch}
                </div>
                <div style={{ fontSize: 12, color: '#8b949e' }}>
                  {count} questions
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {screen === 'quiz' && q && (
        <div style={{ maxWidth: 740, margin: '0 auto', padding: '32px 24px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span
                className="tag"
                style={{
                  background: 'rgba(240,165,0,0.1)',
                  color: '#f0a500',
                  border: '1px solid rgba(240,165,0,0.25)',
                }}
              >
                {q.chapter}
              </span>
              <span
                className="tag"
                style={{
                  background: 'rgba(88,166,255,0.1)',
                  color: '#58a6ff',
                  border: '1px solid rgba(88,166,255,0.25)',
                }}
              >
                {q.part}
              </span>
              {q.multi && (
                <span
                  className="tag"
                  style={{
                    background: 'rgba(188,140,255,0.1)',
                    color: '#bc8cff',
                    border: '1px solid rgba(188,140,255,0.25)',
                  }}
                >
                  Multi-select
                </span>
              )}
            </div>
            <span style={{ fontSize: 13, color: '#6e7681', flexShrink: 0 }}>
              {current + 1} / {questions.length}
            </span>
          </div>

          <div className="progress" style={{ marginBottom: 22 }}>
            <div
              className="progress-fill"
              style={{ width: `${(current / questions.length) * 100}%` }}
            />
          </div>

          <div className="card" style={{ marginBottom: 14 }}>
            {q.question.includes('\n') ? (
              <>
                <p
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: '#e6edf3',
                  }}
                >
                  {q.question.split('\n')[0]}
                </p>
                <div className="code-block">
                  {q.question.split('\n').slice(1).join('\n')}
                </div>
              </>
            ) : (
              <p
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: '#e6edf3',
                }}
              >
                {q.question}
              </p>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              marginBottom: 18,
            }}
          >
            {q.options.map((opt) => (
              <button
                key={opt}
                className={optClass(opt)}
                onClick={() => toggleOption(opt)}
              >
                {opt}
              </button>
            ))}
          </div>

          {submitted && (
            <div
              style={{
                padding: '12px 15px',
                borderRadius: 8,
                marginBottom: 16,
                background: isCorrect ? '#0c2118' : '#1e0f0f',
                border: `1px solid ${isCorrect ? '#1a4731' : '#3c1212'}`,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  color: isCorrect ? '#3fb950' : '#f85149',
                  marginBottom: isCorrect ? 0 : 5,
                }}
              >
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </div>
              {!isCorrect && (
                <div style={{ fontSize: 13, color: '#8b949e' }}>
                  Correct:{' '}
                  <span style={{ color: '#3fb950' }}>
                    {q.answer.join(', ')}
                  </span>
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            {!submitted ? (
              <button
                className="btn-primary"
                style={{ flex: 1 }}
                disabled={selected.length === 0}
                onClick={submitAnswer}
              >
                Submit Answer
              </button>
            ) : (
              <button
                className="btn-primary"
                style={{ flex: 1 }}
                onClick={nextQuestion}
              >
                {current + 1 >= questions.length ? 'See Results →' : 'Next →'}
              </button>
            )}
            <button className="btn-ghost" onClick={() => setScreen('home')}>
              Quit
            </button>
          </div>
        </div>
      )}

      {screen === 'results' && (
        <div style={{ maxWidth: 740, margin: '0 auto', padding: '36px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <div
              style={{
                fontSize: 11,
                color: '#8b949e',
                letterSpacing: 2,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Quiz Complete
            </div>
            <div
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: 72,
                fontWeight: 700,
                lineHeight: 1,
                color:
                  pct >= 70 ? '#3fb950' : pct >= 50 ? '#f0a500' : '#f85149',
              }}
            >
              {pct}%
            </div>
            <div style={{ fontSize: 18, color: '#8b949e', marginTop: 8 }}>
              {score} / {questions.length} correct
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 14,
                color:
                  pct >= 70 ? '#3fb950' : pct >= 50 ? '#f0a500' : '#f85149',
              }}
            >
              {pct >= 80
                ? "Excellent — you're well prepared!"
                : pct >= 60
                ? 'Good effort — review what you missed.'
                : "Keep studying — you've got this!"}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginBottom: 28 }}>
            <button
              className="btn-primary"
              style={{ flex: 1 }}
              onClick={startQuiz}
            >
              Retry
            </button>
            <button className="btn-ghost" onClick={() => setScreen('home')}>
              ← Home
            </button>
          </div>

          <div className="label" style={{ marginBottom: 12 }}>
            Review
          </div>
          {results.map((r, i) => (
            <div key={i} className={`ritem ${r.correct ? 'ok' : 'bad'}`}>
              <span style={{ fontSize: 14, flexShrink: 0, marginTop: 2 }}>
                {r.correct ? '✓' : '✗'}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{ fontSize: 11, color: '#6e7681', marginBottom: 3 }}
                >
                  {r.q.chapter} · {r.q.part}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: '#c9d1d9',
                    lineHeight: 1.5,
                    marginBottom: r.correct ? 0 : 5,
                  }}
                >
                  {r.q.question.split('\n')[0]}
                </div>
                {!r.correct && (
                  <div style={{ fontSize: 12, color: '#3fb950' }}>
                    ✓ {r.q.answer.join(', ')}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
