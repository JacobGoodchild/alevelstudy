/* CS · Paper 1 · 4.1.2 Programming paradigms and OOP */
(function(){
  const C = Atlas.code;
  // tiny class-diagram box drawn with Plot segments
  const cls = (x, y, w, name, fields, methods) => {
    const lh = 0.42, h = (1 + fields.length + methods.length) * lh + 0.3, y0 = y - h;
    const segs = [
      {x1:x,y1:y,x2:x+w,y2:y,color:'ink',width:1.3},{x1:x+w,y1:y,x2:x+w,y2:y0,color:'ink',width:1.3},
      {x1:x+w,y1:y0,x2:x,y2:y0,color:'ink',width:1.3},{x1:x,y1:y0,x2:x,y2:y,color:'ink',width:1.3},
      {x1:x,y1:y-lh-0.1,x2:x+w,y2:y-lh-0.1,color:'ink',width:1},
      {x1:x,y1:y-(1+fields.length)*lh-0.15,x2:x+w,y2:y-(1+fields.length)*lh-0.15,color:'ink',width:1} ];
    const labels = [{x:x+w/2, y:y-lh/2-0.05, html:'<b>'+name+'</b>', cls:'small'}]
      .concat(fields.map((f,i)=>({x:x+0.12, y:y-(1.5+i)*lh-0.12, html:f, cls:'small l'})))
      .concat(methods.map((m,i)=>({x:x+0.12, y:y-(1.5+fields.length+i)*lh-0.2, html:m, cls:'small l'})));
    return { segs, labels, top:y, bottom:y0 };
  };
  const A = cls(2.7, 7.6, 4.6, 'Animal', ['# name : string','- age : int'], ['+ Animal(n, a)','+ MakeSound() : string','+ GetAge() : int']);
  const D = cls(0.1, 3.0, 4.0, 'Dog', ['- breed : string'], ['+ MakeSound(): string']);
  const Ct = cls(5.9, 3.0, 4.0, 'Cat', [], ['+ MakeSound(): string']);
  Atlas.register('cs/oop', {
    intro:'A <b>paradigm</b> is a style of programming. <b>Procedural</b> programs are a hierarchy of subroutines working on data. <b>Object-oriented</b> programs bundle data and the code that works on it into <b>objects</b>, made from <b>classes</b>. The big OOP ideas: <b>encapsulation</b> (hide the insides), <b>inheritance</b> (“is a”), <b>aggregation and composition</b> (“has a”) and <b>polymorphism</b> (same call, different behaviour).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'proc', col:1, row:1, cls:'soft', t:'Procedural', x:'structured approach · hierarchy charts · top-down' },
        { id:'oo', col:2, row:1, cls:'core', t:'Object-oriented', x:'class → objects (instantiation via a constructor)' },
        { id:'enc', col:3, row:1, t:'Encapsulation', x:'private fields, public methods' },
        { id:'inh', col:1, row:2, t:'Inheritance', x:'subclass “is a” superclass · reuse and extend' },
        { id:'poly', col:2, row:2, cls:'core', t:'Polymorphism & overriding', x:'subclass redefines an inherited method' },
        { id:'agg', col:3, row:2, t:'Aggregation / composition', x:'“has a”: white diamond / black diamond' },
        { id:'meth', col:1, row:3, t:'Method kinds', x:'virtual · abstract · static' },
        { id:'acc', col:2, row:3, t:'Access specifiers', x:'public + · private − · protected #' },
        { id:'prin', col:3, row:3, cls:'soft', t:'Design principles', x:'encapsulate what varies · favour composition over inheritance · program to interfaces' },
      ],
      links:[ { from:'proc', to:'oo', label:'' }, { from:'oo', to:'enc', label:'' }, { from:'oo', to:'inh', label:'' }, { from:'inh', to:'poly', label:'enables', strong:true }, { from:'oo', to:'agg', label:'' },
              { from:'poly', to:'meth', label:'' }, { from:'enc', to:'acc', label:'' }, { from:'agg', to:'prin', label:'' } ]
    },
    graphsTitle:'Class diagram and code', graphsHint:'C#, as used on Paper 1',
    graphs:[
      { title:'Class diagram: single inheritance', plot:{ w:340, h:300, x:[0,10], y:[0,8], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          segs:[].concat(A.segs, D.segs, Ct.segs, [
            {x1:2.1,y1:3.0,x2:2.1,y2:3.6,color:'ink',width:1.3},{x1:2.1,y1:3.6,x2:7.9,y2:3.6,color:'ink',width:1.3},{x1:7.9,y1:3.6,x2:7.9,y2:3.0,color:'ink',width:1.3},
            {x1:5,y1:3.6,x2:5,y2:A.bottom,color:'ink',width:1.3,arrow:true} ]),
          labels:[].concat(A.labels, D.labels, Ct.labels) },
        cap:'Arrow points from subclass to superclass (“Dog is an Animal”). <code>+</code> public, <code>−</code> private, <code>#</code> protected. Dog and Cat inherit <code>name</code> and <code>GetAge</code>, and override <code>MakeSound</code>.' },
      { title:'Aggregation vs composition', plot:{ w:340, h:300, x:[0,10], y:[0,8], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          segs:[
            {x1:0.5,y1:7.3,x2:3.5,y2:7.3,color:'ink'},{x1:3.5,y1:7.3,x2:3.5,y2:6.3,color:'ink'},{x1:3.5,y1:6.3,x2:0.5,y2:6.3,color:'ink'},{x1:0.5,y1:6.3,x2:0.5,y2:7.3,color:'ink'},
            {x1:6.5,y1:7.3,x2:9.5,y2:7.3,color:'ink'},{x1:9.5,y1:7.3,x2:9.5,y2:6.3,color:'ink'},{x1:9.5,y1:6.3,x2:6.5,y2:6.3,color:'ink'},{x1:6.5,y1:6.3,x2:6.5,y2:7.3,color:'ink'},
            {x1:4.0,y1:6.8,x2:6.5,y2:6.8,color:'ink'},
            {x1:0.5,y1:3.3,x2:3.5,y2:3.3,color:'ink'},{x1:3.5,y1:3.3,x2:3.5,y2:2.3,color:'ink'},{x1:3.5,y1:2.3,x2:0.5,y2:2.3,color:'ink'},{x1:0.5,y1:2.3,x2:0.5,y2:3.3,color:'ink'},
            {x1:6.5,y1:3.3,x2:9.5,y2:3.3,color:'ink'},{x1:9.5,y1:3.3,x2:9.5,y2:2.3,color:'ink'},{x1:9.5,y1:2.3,x2:6.5,y2:2.3,color:'ink'},{x1:6.5,y1:2.3,x2:6.5,y2:3.3,color:'ink'},
            {x1:4.0,y1:2.8,x2:6.5,y2:2.8,color:'ink'} ],
          params:[
            { fx:t=>[3.5,3.75,4.0,3.75,3.5][Math.min(4,Math.round(t))], fy:t=>[6.8,7.05,6.8,6.55,6.8][Math.min(4,Math.round(t))], t:[0,4], n:5, color:'ink', width:1.4 },
            { fx:t=>[3.5,3.75,4.0,3.75,3.5][Math.min(4,Math.round(t))], fy:t=>[2.8,3.05,2.8,2.55,2.8][Math.min(4,Math.round(t))], t:[0,4], n:5, color:'ink', width:1.4, fill:'ink', fillOpacity:1 } ],
          labels:[ {x:2,y:6.8,html:'<b>Team</b>',cls:'small'},{x:8,y:6.8,html:'<b>Player</b>',cls:'small'},
                   {x:5,y:5.6,html:'aggregation (white ◇): players exist without the team',cls:'small'},
                   {x:2,y:2.8,html:'<b>House</b>',cls:'small'},{x:8,y:2.8,html:'<b>Room</b>',cls:'small'},
                   {x:5,y:1.6,html:'composition (black ◆): rooms die with the house',cls:'small'} ] },
        cap:'The diamond sits on the “whole” end. Composition is the stronger link: the part is created and destroyed by its owner.' },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          abstract class Animal
          {
              protected string name;          // # visible to subclasses
              private int age;                // - only inside Animal

              public Animal(string name, int age)   // constructor
              {
                  this.name = name;
                  this.age = age;
              }
              public abstract string MakeSound();    // no body: must override
              public virtual string Describe()       // may override
              {
                  return name + " says " + MakeSound();
              }
              public int GetAge() { return age; }    // getter: encapsulation
          }`, 'Superclass: abstract and virtual methods')}
        ${C(`
          class Dog : Animal                  // inheritance
          {
              private string breed;
              public Dog(string name, int age, string breed)
                  : base(name, age)           // call superclass constructor
              {
                  this.breed = breed;
              }
              public override string MakeSound() { return "Woof"; }
          }

          class Kennel
          {
              private List<Animal> animals = new List<Animal>();   // aggregation
              public static int Count = 0;      // static: one copy, shared by the class
              public void Add(Animal a) { animals.Add(a); Count++; }
              public void Chorus()
              {
                  foreach (Animal a in animals)
                      Console.WriteLine(a.Describe());   // polymorphism
              }
          }`, 'Subclass, overriding, aggregation, polymorphism')}
      </div>` },
    ],
    defs:[
      { term:'Class', def:'Defines methods and property/attribute fields that capture the common behaviours and characteristics of objects.', ref:'4.1.2.3' },
      { term:'Object / instantiation', def:'An object is an instance of a class. Objects are created using a constructor, implicit or explicit, and a reference to the object is assigned to a reference variable of the class type.', ref:'4.1.2.3' },
      { term:'Encapsulation', def:'Combining data and the methods that act on it into one object, and hiding the internal details so they can only be accessed through the object’s methods.' },
      { term:'Inheritance', def:'A subclass takes on the attributes and methods of its superclass and can add its own: an “is a” relationship.' },
      { term:'Aggregation', def:'An object contains references to other objects that can exist independently of it (“has a”). UML: white diamond line.', ref:'4.1.2.3' },
      { term:'Composition', def:'An object is made of other objects that cannot exist without it — destroy the container and its parts go too. UML: black diamond line.', ref:'4.1.2.3' },
      { term:'Polymorphism', def:'Objects of different classes can be treated through the same interface, and each responds to the same method call in its own way.' },
      { term:'Overriding', def:'A subclass provides its own implementation of a method it inherits, with the same name and parameters.' },
      { term:'Abstract / virtual / static method', def:'Abstract: declared with no body, so subclasses must override it. Virtual: has a body but may be overridden. Static: belongs to the class, so it can be called without creating an object.' },
    ],
    defsHint:'Spec wording for class, instantiation, aggregation and composition; the rest are standard.',
    extras:[
      { title:'Why use…', html:`<div class="cols2">
        <div class="mini"><h3>The structured (procedural) approach</h3><ul><li>Problem broken into modules shown on a hierarchy chart.</li><li>Each module is small, so it’s easier to write, test and maintain.</li><li>Modules can be shared among a team and reused.</li></ul></div>
        <div class="mini"><h3>Object-oriented programming</h3><ul><li>Models real-world things naturally.</li><li>Encapsulation protects data from accidental change.</li><li>Inheritance means code reuse; classes can be reused in other projects.</li><li>Easier to maintain and extend: add a subclass without changing tested code.</li></ul></div>
        <div class="mini"><h3>Favour composition over inheritance</h3><p>Building objects from parts is more flexible than deep inheritance trees; behaviour can change by swapping a part.</p></div>
        <div class="mini"><h3>Program to interfaces, not implementation</h3><p>Code depends on what an object can do (its interface), not how it does it — so implementations can be swapped. (Not tested in practical exams.)</p></div>
      </div>` }
    ],
    examples:[
{ title:'Inheritance, overriding and polymorphism', marks:5, source:'In the style of AQA 7517/1',
        q:`<p>A game has a base class <code>Enemy</code> with a protected field <code>health</code> and a virtual method <code>TakeHit()</code> that subtracts 10. Write a C# subclass <code>ArmouredEnemy</code> whose <code>TakeHit()</code> subtracts only 4, and explain how this shows polymorphism.</p>`,
        a:`<pre class="code"><code>class ArmouredEnemy : Enemy
{
    public override void TakeHit()
    {
        health = health - 4;
    }
}</code></pre>
        <p><code>ArmouredEnemy</code> <b>inherits</b> everything from <code>Enemy</code> and <b>overrides</b> <code>TakeHit</code>. A list of <code>Enemy</code> objects can hold both kinds; calling <code>e.TakeHit()</code> runs the right version for each object’s actual class at run time — that’s <b>polymorphism</b>.</p>`,
        tip:'<code>protected</code> lets subclasses use the field while still hiding it from other classes (encapsulation).' },
      { title:'Association: aggregation vs composition', marks:2, source:'In the style of AQA 7517/1',
        q:`<p>A <code>Car</code> has an <code>Engine</code> that is destroyed with it, and belongs to a <code>Garage</code> that still exists if the car is scrapped. Name each relationship.</p>`,
        a:`<p>Car–Engine: <b>composition</b> (the part can’t exist without the whole). Garage–Car: <b>aggregation</b> (the car exists independently).</p>`,
        tip:'In class diagrams, composition = filled diamond, aggregation = hollow diamond, inheritance = hollow triangle arrow.' },
{ title:'Write an encapsulated class', marks:5, source:'In the style of AQA 7517/1 (C#)',
        q:`<p>Write a C# class <code>BankAccount</code> with a private balance, a constructor that sets an opening balance, a <code>Deposit</code> method that rejects amounts of 0 or less, and a <code>GetBalance</code> method. Explain why the balance is private.</p>`,
        a:`<pre class="code"><code>class BankAccount
{
    private double balance;

    public BankAccount(double openingBalance)
    {
        balance = openingBalance;
    }

    public bool Deposit(double amount)
    {
        if (amount &lt;= 0) return false;
        balance = balance + amount;
        return true;
    }

    public double GetBalance()
    {
        return balance;
    }
}</code></pre>
        <p>The balance is private (<b>encapsulation</b>, information hiding), so code outside the class can only change it through the public methods. These check that each change is valid, e.g. no negative deposits.</p>`,
        tip:'Marks go for: private field, a constructor with the class’s name and no return type, validation in the method, and a public getter.' }
    ], // end examples
  });
})();
