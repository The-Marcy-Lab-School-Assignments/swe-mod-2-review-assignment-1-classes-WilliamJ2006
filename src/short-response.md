# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Song` and a `MediaItem` have an inheritance relationship because "a song is a type of media item". Meanwhile a team and player have a composition relationship because "a team has many players".

1. A `Car` class and an `Engine` class, where a car contains an engine
2. A `Dog` class and an `Animal` class, where a dog is a type of animal
3. A `Classroom` class and a `Student` class, where a classroom contains multiple students
4. A `Rectangle` class and a `Shape` class, where a rectangle is a type of shape
5. A `Computer` class and a `CPU` class, where a computer contains a CPU
6. A `Manager` class and an `Employee` class, where a manager is a type of employee

### Response 1

1. Composition because a `Car` has a `Engine`
2. Inheritance because a `Dog` is a `Animal`
3. Composition because a `Classroom` has multiple `Student` classes
4. Inheritance because a `Rectangle` is a `Shape`
5. Composition because a `Computer` has a `CPU`
6. Inheritance because a `Manager` is a `Employee`

---

## Question 2

In Problem 1, you are asked to implement a `Song`, `Podcast`, and `Audiobook` classes that all extend the `MediaItem` base class. Each class has their own `play()` method. This demonstrates **polymorphism**.

In your own words, explain what polymorphism means and why it is useful. Use the `MediaItem` example from this assignment to support your explanation.

### Response 2

**Polymorphism** is to the same user interface in order to achieve a different result or form. It's useful because it allows you to reuse the interface throughout classes.

It allows me to reuse the `play()` method, first created in the parent class `MediaItem`, later passed down to and overridden by the child classes for different but similar output forms.

---

## Question 3

In JavaScript classes, properties and methods can be either **instance-level** or **static**.

a) What is the difference between an instance property and a static property?

b) Give an example of when you would want to use a static property or method instead of an instance property or method.

### Response 3

a) Instance property is stored by the instance of a class when created and can only be accessed by that instance.

Static property is a property held and sorted by the class itself. This allows it to be used as a tracker across multiple instances.

b) To keep track of every instance by pushing each instance into a static array upon creation, or even keeping track of a total integer throughout every instance.
