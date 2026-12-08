/* CS · Paper 2 · 4.10 Databases */
(function(){
  const C = Atlas.code;
  const rect = (x0,y0,x1,y1) => [ {x1:x0,y1:y0,x2:x1,y2:y0,color:'ink',width:1.5},{x1:x1,y1:y0,x2:x1,y2:y1,color:'ink',width:1.5},{x1:x1,y1:y1,x2:x0,y2:y1,color:'ink',width:1.5},{x1:x0,y1:y1,x2:x0,y2:y0,color:'ink',width:1.5} ];
  // crow's foot "many" end at (x, y) coming from the left
  const many = (x, y) => [ {x1:x-0.5,y1:y,x2:x,y2:y+0.3,color:'ink',width:1.5},{x1:x-0.5,y1:y,x2:x,y2:y-0.3,color:'ink',width:1.5} ];
  Atlas.register('cs/databases', {
    intro:'A <b>relational database</b> stores data in tables (relations) that are linked by keys. Design starts with an <b>entity–relationship model</b>. You then <b>normalise</b> the tables so each fact is stored only once. <b>SQL</b> is used to define tables and to get data in and out. When many users share one database, <b>concurrency control</b> stops their updates clashing.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'er', col:1, row:1, cls:'soft', t:'Entity–relationship model', x:'entities · attributes · one-to-one / one-to-many / many-to-many' },
        { id:'rel', col:2, row:1, cls:'core', t:'Relational database', x:'tables · rows (records) · columns (attributes)' },
        { id:'keys', col:3, row:1, cls:'core', t:'Keys', x:'primary · composite primary · foreign' },
        { id:'norm', col:2, row:2, cls:'core', t:'Normalisation', x:'1NF → 2NF → 3NF' },
        { id:'sql', col:1, row:2, t:'SQL', x:'CREATE TABLE · SELECT · INSERT · UPDATE · DELETE' },
        { id:'cs', col:3, row:2, t:'Client–server database', x:'many clients at once' },
        { id:'conc', col:3, row:3, cls:'soft', t:'Concurrency control', x:'record locks · serialisation · timestamp ordering · commitment ordering' },
      ],
      links:[ { from:'er', to:'rel', label:'' }, { from:'rel', to:'keys', label:'' }, { from:'rel', to:'norm', label:'' }, { from:'keys', to:'norm', label:'' }, { from:'rel', to:'sql', label:'' }, { from:'keys', to:'cs', label:'' }, { from:'cs', to:'conc', label:'lost updates', strong:true } ]
    },
    formulas:{ title:'Third normal form', hint:'“The key, the whole key, and nothing but the key”', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'1NF', items:[ { id:'n1', tex:'\\text{atomic values, no repeating groups}', label:'each field holds one value; each record is unique (has a primary key)', src:'memorise', display:false } ]},
        { id:'g2', col:2, row:1, title:'2NF', items:[ { id:'n2', tex:'\\text{1NF} + \\text{no partial dependencies}', label:'every non-key attribute depends on the <b>whole</b> primary key (only matters for composite keys)', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'3NF', items:[ { id:'n3', tex:'\\text{2NF} + \\text{no non-key dependencies}', label:'no non-key attribute depends on another non-key attribute (no transitive dependencies)', src:'memorise', display:false } ]},
      ],
      links:[ { from:'n1', to:'n2', label:'' }, { from:'n2', to:'n3', label:'' } ]
    },
    graphsTitle:'Worked example', graphsHint:'A school lending library',
    graphs:[
      { title:'Entity–relationship diagram', wide:true, plot:{ w:640, h:120, x:[0,16], y:[0.9,3.1], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          segs:[].concat(rect(0.5,1.4,4,2.6), rect(6.25,1.4,9.75,2.6), rect(12,1.4,15.5,2.6), [{x1:4,y1:2,x2:6.25,y2:2,color:'ink',width:1.5},{x1:9.75,y1:2,x2:12,y2:2,color:'ink',width:1.5}], many(6.25,2), many(9.75,2).map(s=>({x1:2*9.75-s.x1+0.0,y1:s.y1,x2:2*9.75-s.x2,y2:s.y2,color:'ink',width:1.5}))),
          labels:[ {x:2.25,y:2,html:'<b>Student</b>'},{x:8,y:2,html:'<b>Loan</b>'},{x:13.75,y:2,html:'<b>Book</b>'},
                   {x:5.1,y:2.45,html:'one',cls:'small'},{x:5.6,y:1.55,html:'many',cls:'small'},{x:10.4,y:1.55,html:'many',cls:'small'},{x:10.9,y:2.45,html:'one',cls:'small'} ] },
        cap:'A student can have many loans; a book can be on loan many times. The many-to-many link between Student and Book is resolved by the Loan entity (a link table). The crow’s foot marks the “many” end.' },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Entity descriptions (3NF)</h3><p><code>Student(<u>StudentID</u>, FirstName, Surname, Form)</code></p><p><code>Book(<u>BookID</u>, Title, Author, ISBN)</code></p><p><code>Loan(<u>StudentID</u>, <u>BookID</u>, <u>DateOut</u>, DateDue)</code></p>
          <p class="note">Underlined = primary key. In Loan, StudentID and BookID are also <b>foreign keys</b>, and the three underlined together form a <b>composite primary key</b> (a student could borrow the same book twice).</p></div>
        <div class="mini"><h3>Why normalise?</h3><ul><li>No redundant (duplicated) data, so less storage.</li><li>No update anomalies: change a fact in one place only, so data stays consistent.</li><li>No insertion or deletion anomalies (e.g. deleting the last loan doesn’t delete the book’s details).</li><li>Easier to maintain and to change the structure.</li></ul></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          CREATE TABLE Loan (
              StudentID INT,
              BookID    INT,
              DateOut   DATE,
              DateDue   DATE,
              PRIMARY KEY (StudentID, BookID, DateOut),
              FOREIGN KEY (StudentID) REFERENCES Student(StudentID),
              FOREIGN KEY (BookID)    REFERENCES Book(BookID)
          );`, 'Define a table', 'plain')}
        ${C(`
          -- overdue books with the borrower's name (two tables joined)
          SELECT Student.Surname, Book.Title, Loan.DateDue
          FROM Student, Loan, Book
          WHERE Student.StudentID = Loan.StudentID
            AND Book.BookID = Loan.BookID
            AND Loan.DateDue < '2027-03-01'
          ORDER BY Loan.DateDue ASC;

          INSERT INTO Book (BookID, Title, Author, ISBN)
          VALUES (17, 'Dune', 'Herbert', '9780441013593');

          UPDATE Student SET Form = '13B' WHERE StudentID = 204;

          DELETE FROM Loan WHERE BookID = 17;`, 'Retrieve, insert, update, delete', 'plain')}
      </div>` },
    ],
    defs:[
      { term:'Relational database', def:'A database that stores data in separate tables (relations), each about one entity, linked to each other through primary and foreign keys.' },
      { term:'Entity', def:'A thing (object, person, event) about which data is stored, e.g. Student.' },
      { term:'Attribute', def:'A property or characteristic of an entity — a column (field) in a table.', ref:'4.10.2' },
      { term:'Primary key', def:'An attribute that uniquely identifies each record in a table.', ref:'4.10.2' },
      { term:'Composite primary key', def:'A primary key made of two or more attributes that together uniquely identify each record.', ref:'4.10.2' },
      { term:'Foreign key', def:'An attribute in one table that is the primary key of another table, used to link the tables.', ref:'4.10.2' },
      { term:'Third normal form', def:'A relation is in 3NF if it is in 2NF and every non-key attribute depends only on the primary key — the key, the whole key and nothing but the key.' },
      { term:'Record lock', def:'While one client is editing a record, it is locked so no other client can change it, preventing lost updates. (Can cause deadlock if two clients each wait for the other.)' },
      { term:'Serialisation', def:'Transactions are run so the result is as if they happened one after another, not overlapping.' },
      { term:'Timestamp ordering', def:'Each transaction gets a timestamp; the DBMS uses read and write timestamps on each record to make sure conflicting transactions are applied in timestamp order, rejecting (restarting) ones that would break this.' },
      { term:'Commitment ordering', def:'Transactions are committed in an order chosen so that they don’t conflict, avoiding lost updates and deadlock.' },
    ],
    examples:[
{ title:'Normalise to third normal form', marks:5, source:'In the style of AQA 7517/2 (2023 Q5)',
        q:`<p>A cinema stores <code>Booking(BookingID, CustomerName, CustomerEmail, ShowingID, FilmTitle, ShowDate, Screen)</code>. Each showing is of one film. Write the relations in 3NF, underlining primary keys.</p>`,
        a:`<p><code>Customer(<u>CustomerID</u>, Name, Email)</code><br><code>Film(<u>FilmID</u>, Title)</code><br><code>Showing(<u>ShowingID</u>, FilmID, ShowDate, Screen)</code><br><code>Booking(<u>BookingID</u>, CustomerID, ShowingID)</code></p>
        <p>New surrogate keys CustomerID and FilmID are added because the original relation has no identifier for a customer or a film (CustomerEmail could instead be the key of Customer).</p>
        <p>Every non-key attribute now depends on the key, the whole key and nothing but the key: no repeated customer or film details, so no update anomalies.</p>`,
        tip:'Foreign keys (e.g. FilmID in Showing) link the tables.' },
      { title:'Write SQL', marks:4, source:'In the style of AQA 7517/2 (2023 Q5)',
        q:`<p>Using the relations above, write SQL to list the title and screen of every showing on 2027-03-29, in screen order.</p>`,
        a:`<pre class="code"><code>SELECT Film.Title, Showing.Screen
FROM Film, Showing
WHERE Film.FilmID = Showing.FilmID
  AND Showing.ShowDate = '2027-03-29'
ORDER BY Showing.Screen;</code></pre>`,
        tip:'The join condition (matching keys) is a mark on its own. Also know INSERT, UPDATE, DELETE and CREATE TABLE.' },
{ title:'Concurrent access', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>Two booking clerks use a client–server database at the same time, and both try to sell the last seat on a flight. Explain the problem that could occur, and describe <b>two</b> methods the database could use to prevent it.</p>`,
        a:`<p><b>Problem</b>: both clerks read the record showing 1 seat free. Both sell it and write back, so one update is lost and the seat is sold twice (a <b>lost update</b>).</p>
        <p>Methods (any two):</p>
        <ul><li><b>Record locks</b>: the first clerk’s transaction locks the record; the second must wait until it is released.</li>
        <li><b>Serialisation</b>: transactions are run so that the outcome is the same as running them one after another.</li>
        <li><b>Timestamp ordering</b>: each transaction gets a timestamp; a transaction that would overwrite data used by a later one is rejected and restarted.</li>
        <li><b>Commitment ordering</b>: transactions are ordered by their dependencies so that they commit in a safe order.</li></ul>`,
        tip:'Describe the problem as a sequence of reads and writes, then explain how each method breaks that sequence.' },
{ title:'Changing data with SQL', marks:5, source:'In the style of AQA 7517/2',
        q:`<p>Using <code>Film(FilmID, Title)</code> and <code>Showing(ShowingID, FilmID, ShowDate, Screen)</code>, write SQL to (a) add the film with ID F12 and title Arrival [1] (b) move showing S301 to screen 4 [2] (c) delete every showing before 1 January 2027. [1] (d) Explain why deleting a film that still has showings may be refused. [1]</p>`,
        a:`<pre><code>INSERT INTO Film (FilmID, Title)
VALUES ('F12', 'Arrival');

UPDATE Showing
SET Screen = 4
WHERE ShowingID = 'S301';

DELETE FROM Showing
WHERE ShowDate &lt; '2027-01-01';</code></pre>
        <p>(d) Referential integrity: showings point at the film through the foreign key FilmID. Deleting the film would leave them pointing at a record that no longer exists.</p>`,
        tip:'UPDATE and DELETE without a WHERE clause change every row in the table. Always check you have one.' }
    ], // end examples
  });
})();
