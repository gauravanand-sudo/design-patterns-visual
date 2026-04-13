export type Category = 'creational' | 'structural' | 'behavioral'

export interface Step {
  num: number
  label: string
  detail: string
}

export interface Snippet {
  title: string
  description: string
  code: string
}

export interface RealWorldUsage {
  context: string
  example: string
}

export interface Pattern {
  id: string
  name: string
  category: Category
  tagline: string
  intent: string
  problem: string
  participants: string[]
  steps: Step[]
  snippets: Snippet[]
  cpp: string
  realWorld: RealWorldUsage[]
}

export const patterns: Pattern[] = [
  /* ─── OBSERVER ─────────────────────────────────────────────────── */
  {
    id: 'observer',
    name: 'Observer',
    category: 'behavioral',
    tagline: 'One state change, many listeners notified automatically.',
    intent: 'Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.',
    problem: 'You have an object whose state other objects depend on. Polling is wasteful — every dependent checks the object repeatedly. Direct coupling is brittle — the subject has to know every dependent by type and call them manually.',
    participants: ['Subject', 'Observer', 'ConcreteSubject', 'ConcreteObserver'],
    steps: [
      { num: 1, label: 'Subscribe',       detail: 'Observers register themselves with the Subject by calling subscribe(). The Subject stores callbacks in a list.' },
      { num: 2, label: 'State changes',   detail: 'Something triggers a state change on the Subject — e.g. set_value(42). The Subject updates its internal state.' },
      { num: 3, label: 'notify() fires',  detail: 'The Subject iterates its observer list and calls each callback with the new value.' },
      { num: 4, label: 'Each update()',   detail: 'Every registered Observer receives the notification and reacts — Logger logs it, Display renders it, Alerter checks thresholds.' },
      { num: 5, label: 'Decoupled',       detail: 'Subject knows nothing about concrete Observer types. Adding a new observer requires zero changes to Subject code.' },
    ],
    snippets: [
      {
        title: 'Without Observer',
        description: 'The naive approach — Subject directly calls each dependent. Adding a new consumer requires modifying Subject.',
        code: `// BAD: Subject tightly coupled to every consumer
class Signal {
  int value_ = 0;
  Logger   logger_;
  Display  display_;
  Alerter  alerter_;

public:
  void set_value(int v) {
    value_ = v;
    logger_.log(v);      // direct call — brittle
    display_.render(v);  // must modify Signal to add/remove
    alerter_.check(v);   // any consumer changes break this class
  }
};`,
      },
      {
        title: 'Observer Interface',
        description: 'The Subject stores generic callbacks. Observers register at runtime — Subject never imports or names them.',
        code: `#include <functional>
#include <vector>

// Subject — knows nothing about concrete observers
class Subject {
  int value_ = 0;
  std::vector<std::function<void(int)>> observers_;

public:
  void subscribe(std::function<void(int)> cb) {
    observers_.push_back(std::move(cb));
  }

  void unsubscribe() { observers_.clear(); } // simplified

  void set_value(int v) {
    value_ = v;
    for (auto& cb : observers_) cb(v);  // notify all
  }
};`,
      },
      {
        title: 'Wiring Observers',
        description: 'Each observer is registered independently. Adding a new one is one line — no changes to Subject.',
        code: `Subject signal;

// Register any number of observers
signal.subscribe([](int v) {
  std::cout << "[Logger]  value = " << v << "\\n";
});
signal.subscribe([](int v) {
  std::cout << "[Display] rendering " << v << "\\n";
});
signal.subscribe([](int v) {
  if (v > 100) std::cout << "[Alert!] threshold crossed\\n";
});

signal.set_value(42);   // Logger + Display fire
signal.set_value(150);  // Logger + Display + Alert fire`,
      },
    ],
    cpp: `#include <functional>
#include <vector>
#include <string>
#include <iostream>

class Subject {
  std::vector<std::function<void(int)>> observers_;
  int value_ = 0;
public:
  void subscribe(std::function<void(int)> cb) {
    observers_.push_back(std::move(cb));
  }
  void set_value(int v) {
    value_ = v;
    for (auto& cb : observers_) cb(v);
  }
  int get() const { return value_; }
};

// Concrete observers — just lambdas or structs
struct Logger {
  void on_change(int v) {
    std::cout << "[log] value=" << v << "\\n";
  }
};

struct Alerter {
  int threshold;
  void on_change(int v) {
    if (v > threshold)
      std::cout << "[alert] exceeded " << threshold << "\\n";
  }
};

int main() {
  Subject signal;
  Logger  logger;
  Alerter alerter{100};

  signal.subscribe([&](int v){ logger.on_change(v); });
  signal.subscribe([&](int v){ alerter.on_change(v); });
  signal.subscribe([](int v){
    std::cout << "[display] " << v << "\\n";
  });

  signal.set_value(42);   // Logger, Display fire
  signal.set_value(150);  // Logger, Display, Alert fire
}`,
    realWorld: [
      { context: 'EDA simulators',   example: "Xcelium's event-driven propagation — a signal change notifies all sensitive processes registered to that net." },
      { context: 'Qt framework',     example: 'Signals and slots: QPushButton::clicked() notifies any slot connected to it — GUI decoupled from logic.' },
      { context: 'Node.js',          example: "EventEmitter.on('data', cb) — fs.ReadStream notifies all listeners on each chunk read from disk." },
      { context: 'Financial systems', example: 'A market data feed notifies strategy engines, risk monitors, and loggers simultaneously on each tick.' },
    ],
  },

  /* ─── STRATEGY ──────────────────────────────────────────────────── */
  {
    id: 'strategy',
    name: 'Strategy',
    category: 'behavioral',
    tagline: 'Swap algorithms at runtime without changing the caller.',
    intent: 'Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.',
    problem: 'Your class does the same job multiple ways depending on context — different sort orders, different sync mechanisms, different payment providers. Using if/else chains or subclasses for each combination leads to explosion of code paths and makes adding new variants painful.',
    participants: ['Context', 'Strategy', 'ConcreteStrategyA', 'ConcreteStrategyB'],
    steps: [
      { num: 1, label: 'Define interface',  detail: 'Create a Strategy interface with the single method the Context will call (e.g. lock/unlock, execute, compress).' },
      { num: 2, label: 'Concrete impls',   detail: 'Each algorithm variant implements the interface independently. CoarseGrained uses a mutex; Atomic uses a flag.' },
      { num: 3, label: 'Context stores',   detail: 'Context holds a pointer/reference to a Strategy. It has no idea which concrete type it is.' },
      { num: 4, label: 'Inject at runtime', detail: 'Caller passes the desired strategy into Context at construction or via a setter. The strategy can change mid-run.' },
      { num: 5, label: 'Delegate call',    detail: 'Context calls strategy_->lock() — dispatches to whichever concrete strategy was injected. No if/else in Context.' },
    ],
    snippets: [
      {
        title: 'Without Strategy',
        description: 'Every new sync mode requires modifying SimEngine. Adding Atomic locking means touching the engine itself.',
        code: `// BAD: algorithm baked into the context
class SimEngine {
  SyncMode mode_;
public:
  void run() {
    if (mode_ == COARSE) {
      global_mutex.lock();
      // ... run simulation ...
      global_mutex.unlock();
    } else if (mode_ == FINE) {
      // ... different locking ...
    } else if (mode_ == ATOMIC) {
      // ... yet another variant ...
    }
    // Add new mode? Modify this class.
  }
};`,
      },
      {
        title: 'Strategy Interface',
        description: 'A clean interface separates the algorithm from the context. Each variant is its own self-contained class.',
        code: `struct SyncStrategy {
  virtual void lock()   = 0;
  virtual void unlock() = 0;
  virtual ~SyncStrategy() = default;
};

struct CoarseGrained : SyncStrategy {
  std::mutex m_;
  void lock()   override { m_.lock(); }
  void unlock() override { m_.unlock(); }
};

struct FineGrained : SyncStrategy {
  std::shared_mutex m_;
  void lock()   override { m_.lock_shared(); }
  void unlock() override { m_.unlock_shared(); }
};

struct Atomic : SyncStrategy {
  std::atomic_flag f_ = ATOMIC_FLAG_INIT;
  void lock()   override { while (f_.test_and_set(std::memory_order_acquire)); }
  void unlock() override { f_.clear(std::memory_order_release); }
};`,
      },
      {
        title: 'Context + Injection',
        description: 'SimEngine is unchanged whether you inject coarse, fine, or atomic. Switch strategies without touching the engine.',
        code: `class SimEngine {
  std::unique_ptr<SyncStrategy> sync_;
public:
  explicit SimEngine(std::unique_ptr<SyncStrategy> s)
    : sync_(std::move(s)) {}

  void set_strategy(std::unique_ptr<SyncStrategy> s) {
    sync_ = std::move(s);  // hot-swap at runtime
  }

  void run_step() {
    sync_->lock();
    // ... simulate one delta cycle ...
    sync_->unlock();
  }
};

// Usage — inject at construction
SimEngine engine{std::make_unique<Atomic>()};
engine.run_step();

// Or swap mid-run based on contention metrics
if (contention_rate > 0.8)
  engine.set_strategy(std::make_unique<FineGrained>());`,
      },
    ],
    cpp: `#include <mutex>
#include <shared_mutex>
#include <atomic>
#include <memory>
#include <iostream>

struct SyncStrategy {
  virtual void lock()   = 0;
  virtual void unlock() = 0;
  virtual ~SyncStrategy() = default;
};

struct CoarseGrained : SyncStrategy {
  std::mutex m_;
  void lock()   override { m_.lock(); }
  void unlock() override { m_.unlock(); }
};

struct Atomic : SyncStrategy {
  std::atomic_flag f_ = ATOMIC_FLAG_INIT;
  void lock()   override {
    while (f_.test_and_set(std::memory_order_acquire));
  }
  void unlock() override { f_.clear(std::memory_order_release); }
};

class SimEngine {
  std::unique_ptr<SyncStrategy> sync_;
  int steps_ = 0;
public:
  explicit SimEngine(std::unique_ptr<SyncStrategy> s)
    : sync_(std::move(s)) {}

  void run_step() {
    sync_->lock();
    ++steps_;
    sync_->unlock();
  }

  int steps() const { return steps_; }
};

int main() {
  SimEngine coarse_engine{std::make_unique<CoarseGrained>()};
  SimEngine atomic_engine{std::make_unique<Atomic>()};

  for (int i = 0; i < 1000; ++i) coarse_engine.run_step();
  for (int i = 0; i < 1000; ++i) atomic_engine.run_step();

  std::cout << coarse_engine.steps() << " " << atomic_engine.steps();
}`,
    realWorld: [
      { context: 'C++ standard library', example: 'std::sort(begin, end, comparator) — sort algorithm fixed, ordering strategy injected as a callable.' },
      { context: 'Multicore simulators', example: 'Celeris plugs in CoarseGrained, FineGrained, or Atomic sync strategy without touching the engine loop.' },
      { context: 'Payment gateways',    example: 'A checkout service swaps Stripe/PayPal/Razorpay by replacing one strategy object — no checkout logic changes.' },
      { context: 'Compression codecs',  example: 'A file archiver selects zstd, lz4, or brotli at runtime — all implement compress()/decompress().' },
    ],
  },

  /* ─── COMMAND ───────────────────────────────────────────────────── */
  {
    id: 'command',
    name: 'Command',
    category: 'behavioral',
    tagline: 'Wrap requests as objects — queue, log, and undo them.',
    intent: 'Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.',
    problem: 'You need to support undo/redo, operation queuing, macro recording, or deferred execution. Calling methods directly gives you no way to reverse, store, or replay operations.',
    participants: ['Command', 'ConcreteCommand', 'Invoker', 'Receiver'],
    steps: [
      { num: 1, label: 'Create Command',   detail: 'Client creates a ConcreteCommand object, binding it to a Receiver (the object that actually does the work).' },
      { num: 2, label: 'Pass to Invoker',  detail: 'Client passes the Command to an Invoker (e.g. a CommandHistory or job queue). Invoker stores it without knowing its type.' },
      { num: 3, label: 'execute()',        detail: 'Invoker calls command->execute(). The Command calls the appropriate method on its Receiver and records state for undo.' },
      { num: 4, label: 'Push to history', detail: 'Executed Command is pushed onto the history stack. The operation is now reversible.' },
      { num: 5, label: 'undo()',           detail: 'User triggers undo. Invoker pops the top Command and calls undo(), which reverses the Receiver operation exactly.' },
    ],
    snippets: [
      {
        title: 'Without Command',
        description: 'Direct calls cannot be undone or queued. Every undo requires a parallel reverse-implementation scattered across the codebase.',
        code: `// BAD: direct method calls — no undo, no history
class Editor {
  std::string doc_;
public:
  void insert(size_t pos, std::string text) {
    doc_.insert(pos, text);
    // How do we undo this? We'd need to track state manually
    // everywhere insert() is called.
  }
  void erase(size_t pos, size_t len) {
    doc_.erase(pos, len);
    // Same problem — no centralized reversal mechanism
  }
};`,
      },
      {
        title: 'Command Interface',
        description: 'Every operation becomes an object with execute() and undo(). History is just a stack of these objects.',
        code: `struct Command {
  virtual void execute() = 0;
  virtual void undo()    = 0;
  virtual ~Command()     = default;
};

struct InsertCmd : Command {
  std::string& doc_;
  size_t       pos_;
  std::string  text_;

  InsertCmd(std::string& d, size_t p, std::string t)
    : doc_(d), pos_(p), text_(std::move(t)) {}

  void execute() override { doc_.insert(pos_, text_); }
  void undo()    override { doc_.erase(pos_, text_.size()); }
};

struct EraseCmd : Command {
  std::string& doc_;
  size_t pos_, len_;
  std::string saved_; // captured on execute for undo

  void execute() override {
    saved_ = doc_.substr(pos_, len_);
    doc_.erase(pos_, len_);
  }
  void undo() override { doc_.insert(pos_, saved_); }
};`,
      },
      {
        title: 'CommandHistory (Invoker)',
        description: 'The Invoker manages the history stack. Redo, undo, replay, and queuing all live here — zero coupling to concrete commands.',
        code: `class CommandHistory {
  std::stack<std::unique_ptr<Command>> done_;
  std::stack<std::unique_ptr<Command>> undone_;

public:
  void execute(std::unique_ptr<Command> cmd) {
    cmd->execute();
    done_.push(std::move(cmd));
    while (!undone_.empty()) undone_.pop(); // clear redo
  }

  void undo() {
    if (done_.empty()) return;
    done_.top()->undo();
    undone_.push(std::move(done_.top()));
    done_.pop();
  }

  void redo() {
    if (undone_.empty()) return;
    undone_.top()->execute();
    done_.push(std::move(undone_.top()));
    undone_.pop();
  }
};

// Usage
std::string doc;
CommandHistory history;
history.execute(std::make_unique<InsertCmd>(doc, 0, "Hello"));
history.execute(std::make_unique<InsertCmd>(doc, 5, " World"));
history.undo();   // removes " World"
history.redo();   // re-adds " World"`,
      },
    ],
    cpp: `#include <stack>
#include <memory>
#include <string>
#include <iostream>

struct Command {
  virtual void execute() = 0;
  virtual void undo()    = 0;
  virtual ~Command()     = default;
};

struct InsertCmd : Command {
  std::string& doc_;
  size_t       pos_;
  std::string  text_;

  InsertCmd(std::string& d, size_t p, std::string t)
    : doc_(d), pos_(p), text_(std::move(t)) {}

  void execute() override { doc_.insert(pos_, text_); }
  void undo()    override { doc_.erase(pos_, text_.size()); }
};

class CommandHistory {
  std::stack<std::unique_ptr<Command>> done_;
public:
  void execute(std::unique_ptr<Command> cmd) {
    cmd->execute();
    done_.push(std::move(cmd));
  }
  void undo() {
    if (done_.empty()) return;
    done_.top()->undo();
    done_.pop();
  }
  size_t size() const { return done_.size(); }
};

int main() {
  std::string doc;
  CommandHistory history;

  history.execute(std::make_unique<InsertCmd>(doc, 0, "Hello"));
  history.execute(std::make_unique<InsertCmd>(doc, 5, " World"));
  std::cout << doc << "\\n";  // Hello World

  history.undo();
  std::cout << doc << "\\n";  // Hello

  history.undo();
  std::cout << doc << "\\n";  // (empty)
}`,
    realWorld: [
      { context: 'Text editors',    example: 'Every edit is a Command stored on a stack. Ctrl+Z pops and calls undo(); Ctrl+Y re-executes.' },
      { context: 'EDA tools',       example: 'Schematic edits are Command objects. The tool replays or rolls back an entire design session.' },
      { context: 'Job schedulers',  example: 'Tasks are Command objects enqueued for worker threads. Failed tasks call execute() again for retry.' },
      { context: 'Macro recording', example: 'IDE macros record each action as a Command sequence; playback calls execute() deterministically.' },
    ],
  },

  /* ─── FACTORY ───────────────────────────────────────────────────── */
  {
    id: 'factory',
    name: 'Factory Method',
    category: 'creational',
    tagline: 'Let subclasses decide which class to instantiate.',
    intent: 'Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.',
    problem: 'Your framework needs to create objects, but it should not be hardcoded to specific classes. The framework knows when to create, but not what to create. Subclasses or configurations should control what gets built.',
    participants: ['Creator', 'ConcreteCreator', 'Product', 'ConcreteProduct'],
    steps: [
      { num: 1, label: 'Product interface', detail: 'Define a Product interface (e.g. Lexer) that all concrete products must implement.' },
      { num: 2, label: 'Creator declares', detail: 'Creator declares the factory method make_lexer() returning Product*. It may provide a default or leave it abstract.' },
      { num: 3, label: 'Subclass overrides', detail: 'CParserFactory overrides make_lexer() to return a CLexer. VerilogFactory returns a VerilogLexer.' },
      { num: 4, label: 'Client uses Creator', detail: 'Client holds a Creator* and calls make_lexer(). It works with the returned Product via the interface — blind to concrete type.' },
      { num: 5, label: 'Open/Closed',       detail: 'Adding a new language means adding a new Creator subclass — zero changes to existing code.' },
    ],
    snippets: [
      {
        title: 'Without Factory Method',
        description: 'Client directly instantiates — hardcoded to concrete types. Adding a language means modifying client code.',
        code: `// BAD: client picks concrete type explicitly
void run_parser(std::string lang) {
  if (lang == "C") {
    CLexer lexer;
    CParser parser(lexer);
    parser.parse();
  } else if (lang == "verilog") {
    VerilogLexer lexer;
    VerilogParser parser(lexer);
    parser.parse();
  }
  // Adding SystemVerilog? Modify this function.
}`,
      },
      {
        title: 'Product + Creator',
        description: 'Creator declares the factory method. Subclasses decide the concrete product — client never sees a constructor.',
        code: `struct Token { enum Type { INT, FLOAT, IDENT, EOF_ } type; std::string val; };

// Abstract Product
struct Lexer {
  virtual std::unique_ptr<Token> next_token() = 0;
  virtual ~Lexer() = default;
};

// Abstract Creator
struct ParserFactory {
  // Factory method — subclasses override this
  virtual std::unique_ptr<Lexer> make_lexer() = 0;

  // Template method uses factory method internally
  void run_pipeline() {
    auto lexer = make_lexer();   // polymorphic creation
    Token* tok;
    while ((tok = lexer->next_token().get())->type != Token::EOF_) {
      // process...
    }
  }
};`,
      },
      {
        title: 'Concrete Creators',
        description: 'Each language gets its own factory. New language = new class, no existing code touched.',
        code: `struct CLexer : Lexer {
  std::unique_ptr<Token> next_token() override {
    // C tokenization rules
    return std::make_unique<Token>(Token::IDENT, "x");
  }
};

struct VerilogLexer : Lexer {
  std::unique_ptr<Token> next_token() override {
    // Verilog tokenization rules
    return std::make_unique<Token>(Token::IDENT, "clk");
  }
};

struct CParserFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<CLexer>();
  }
};

struct VerilogFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<VerilogLexer>();
  }
};

// Client
std::unique_ptr<ParserFactory> factory = std::make_unique<VerilogFactory>();
factory->run_pipeline();  // uses VerilogLexer internally`,
      },
    ],
    cpp: `#include <memory>
#include <string>
#include <iostream>

struct Token {
  enum Type { INT, FLOAT, IDENT, EOF_ } type;
  std::string val;
};

struct Lexer {
  virtual std::unique_ptr<Token> next_token() = 0;
  virtual ~Lexer() = default;
};

struct CLexer : Lexer {
  bool done_ = false;
  std::unique_ptr<Token> next_token() override {
    if (done_) return std::make_unique<Token>(Token::EOF_, "");
    done_ = true;
    return std::make_unique<Token>(Token::IDENT, "int_var");
  }
};

struct VerilogLexer : Lexer {
  bool done_ = false;
  std::unique_ptr<Token> next_token() override {
    if (done_) return std::make_unique<Token>(Token::EOF_, "");
    done_ = true;
    return std::make_unique<Token>(Token::IDENT, "clk");
  }
};

struct ParserFactory {
  virtual std::unique_ptr<Lexer> make_lexer() = 0;
  void run() {
    auto lex = make_lexer();
    auto tok = lex->next_token();
    std::cout << "token: " << tok->val << "\\n";
  }
};

struct CParserFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<CLexer>();
  }
};

struct VerilogFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<VerilogLexer>();
  }
};

int main() {
  std::unique_ptr<ParserFactory> f = std::make_unique<VerilogFactory>();
  f->run();   // prints: token: clk
}`,
    realWorld: [
      { context: 'Compiler front-ends', example: 'A parser factory creates Lexer, Parser, or ASTBuilder depending on the input language dialect.' },
      { context: 'LLVM',               example: 'IRBuilder::Create* are factory methods producing typed IR instruction nodes for the current basic block.' },
      { context: 'Database drivers',   example: 'DriverManager::getConnection() returns MySQLConnection or PostgresConnection based on the JDBC URL.' },
      { context: 'UI toolkits',        example: 'Cross-platform widget factory creates WinButton on Windows and GTKButton on Linux — same call site.' },
    ],
  },

  /* ─── BUILDER ───────────────────────────────────────────────────── */
  {
    id: 'builder',
    name: 'Builder',
    category: 'creational',
    tagline: 'Construct complex objects step by step.',
    intent: 'Separate the construction of a complex object from its representation so that the same construction process can create different representations.',
    problem: 'A constructor with 8+ parameters is hard to read and error-prone. Optional parameters cause telescoping constructors or messy overloads. The order of arguments is non-obvious and parameters of the same type are silently swappable.',
    participants: ['Builder', 'ConcreteBuilder', 'Director', 'Product'],
    steps: [
      { num: 1, label: 'Define product',   detail: 'Product (SimConfig) has many optional fields with sensible defaults. Direct construction is unreadable.' },
      { num: 2, label: 'Builder methods',  detail: 'Each setter sets one field and returns *this — enabling the fluent (method-chaining) interface.' },
      { num: 3, label: 'Chain calls',      detail: 'Client chains calls in reading order: .threads(8).events(1M).sync("fine").verbose()' },
      { num: 4, label: 'build()',          detail: 'build() validates invariants and returns the fully constructed, immutable Product.' },
      { num: 5, label: 'Reuse builder',    detail: 'The same builder class can produce different configurations — one for benchmarks, one for debug runs.' },
    ],
    snippets: [
      {
        title: 'Without Builder',
        description: 'Telescoping constructors — which int is which? Swapping threads and events compiles fine but produces wrong results.',
        code: `// BAD: which argument is threads? events? seed?
SimConfig cfg1(8, 1000000, true, "fine_grained", 42);
SimConfig cfg2(1000000, 8, false, "coarse", 0);
//             ^^^^^^^ oops — threads/events swapped
//             compiles fine, runs wrong

// Overload explosion:
SimConfig(int threads);
SimConfig(int threads, int events);
SimConfig(int threads, int events, bool verbose);
SimConfig(int threads, int events, bool verbose, std::string sync);
// ... 16 overloads for 4 optional params`,
      },
      {
        title: 'Builder Class',
        description: 'Each setter is self-documenting. Returns *this for chaining. Defaults live in one place.',
        code: `struct SimConfig {
  int         threads   = 1;
  int         events    = 10'000;
  bool        verbose   = false;
  std::string sync_mode = "coarse";
  uint32_t    seed      = 0;
};

class SimConfigBuilder {
  SimConfig cfg_;
public:
  SimConfigBuilder& threads(int n)          { cfg_.threads   = n; return *this; }
  SimConfigBuilder& events(int n)           { cfg_.events    = n; return *this; }
  SimConfigBuilder& verbose()               { cfg_.verbose   = true; return *this; }
  SimConfigBuilder& sync(std::string mode)  { cfg_.sync_mode = std::move(mode); return *this; }
  SimConfigBuilder& seed(uint32_t s)        { cfg_.seed      = s; return *this; }

  SimConfig build() {
    if (cfg_.threads < 1) throw std::invalid_argument("threads must be >= 1");
    if (cfg_.events  < 1) throw std::invalid_argument("events must be >= 1");
    return cfg_;   // return immutable copy
  }
};`,
      },
      {
        title: 'Fluent Usage',
        description: 'Reading like prose. Two different configurations from the same builder — each is distinct and validated.',
        code: `// Benchmark configuration
auto bench_cfg = SimConfigBuilder{}
  .threads(8)
  .events(1'000'000)
  .sync("fine_grained")
  .build();

// Debug configuration — different shape, same builder
auto debug_cfg = SimConfigBuilder{}
  .threads(1)
  .events(100)
  .verbose()
  .sync("coarse")
  .seed(42)
  .build();

SimEngine bench_engine{bench_cfg};
SimEngine debug_engine{debug_cfg};`,
      },
    ],
    cpp: `#include <string>
#include <stdexcept>
#include <iostream>

struct SimConfig {
  int         threads   = 1;
  int         events    = 10'000;
  bool        verbose   = false;
  std::string sync_mode = "coarse";
  uint32_t    seed      = 0;
};

class SimConfigBuilder {
  SimConfig cfg_;
public:
  SimConfigBuilder& threads(int n)         { cfg_.threads   = n; return *this; }
  SimConfigBuilder& events(int n)          { cfg_.events    = n; return *this; }
  SimConfigBuilder& verbose()              { cfg_.verbose   = true; return *this; }
  SimConfigBuilder& sync(std::string mode) { cfg_.sync_mode = std::move(mode); return *this; }
  SimConfigBuilder& seed(uint32_t s)       { cfg_.seed      = s; return *this; }

  SimConfig build() {
    if (cfg_.threads < 1)
      throw std::invalid_argument("threads must be >= 1");
    return cfg_;
  }
};

int main() {
  auto cfg = SimConfigBuilder{}
    .threads(8)
    .events(1'000'000)
    .sync("fine_grained")
    .verbose()
    .build();

  std::cout << "threads: "   << cfg.threads   << "\\n";
  std::cout << "events: "    << cfg.events    << "\\n";
  std::cout << "sync: "      << cfg.sync_mode << "\\n";
  std::cout << "verbose: "   << cfg.verbose   << "\\n";
}`,
    realWorld: [
      { context: 'SQL query builders',  example: 'QueryBuilder.select("*").from("events").where("t > 0").limit(100).build()' },
      { context: 'Protobuf / gRPC',    example: 'MessageLite::Builder assembles fields before build() produces an immutable, validated message.' },
      { context: 'HTTP clients',       example: 'libcurl: set URL, headers, timeout, auth step-by-step before curl_easy_perform().' },
      { context: 'Simulation config',  example: 'SimConfigBuilder sets thread count, event limit, sync mode, and verbosity before engine construction.' },
    ],
  },

  /* ─── SINGLETON ─────────────────────────────────────────────────── */
  {
    id: 'singleton',
    name: 'Singleton',
    category: 'creational',
    tagline: 'Exactly one instance, globally accessible.',
    intent: 'Ensure a class has only one instance and provide a global point of access to it.',
    problem: 'Some resources must have exactly one instance — a log sink, a device handle, a thread pool. Global variables work but offer no lazy initialization, thread safety, or controlled destruction. Multiple instances of a Logger would interleave output; multiple thread pools would thrash the scheduler.',
    participants: ['Singleton'],
    steps: [
      { num: 1, label: 'Private ctor',    detail: 'Constructor is private — no external code can call new Logger(). Prevents accidental duplication.' },
      { num: 2, label: 'Static instance', detail: 'A function-local static is declared inside instance(). C++11 guarantees it is initialized exactly once, thread-safely.' },
      { num: 3, label: 'instance() call', detail: 'All code calls Logger::instance() to get the object. First call constructs it; subsequent calls return the same object.' },
      { num: 4, label: 'Delete copies',   detail: 'Copy constructor and copy assignment are deleted. No accidental duplication via assignment or pass-by-value.' },
      { num: 5, label: 'Use anywhere',    detail: 'Any subsystem, from any translation unit, calls Logger::instance().log() and writes to the same file descriptor.' },
    ],
    snippets: [
      {
        title: 'Without Singleton',
        description: 'Multiple Logger instances write to the same file with interleaved output and race conditions.',
        code: `// BAD: every team creates their own logger
// subsystem_a.cpp
Logger logger_a("app.log");

// subsystem_b.cpp
Logger logger_b("app.log");  // same file, two streams

// Result: interleaved writes, seek races,
// duplicate log entries, file descriptor leak
logger_a.log("starting");
logger_b.log("starting");   // duplicated
// Output is non-deterministic`,
      },
      {
        title: 'Singleton Implementation',
        description: 'C++11 function-local static: initialized once, thread-safe by the standard. No explicit locking needed.',
        code: `class Logger {
  std::mutex   mu_;
  std::ofstream out_;

  Logger() : out_("app.log", std::ios::app) {}  // private

public:
  // C++11 §6.7: static local init is thread-safe
  static Logger& instance() {
    static Logger inst;   // constructed exactly once
    return inst;
  }

  // Prevent copies
  Logger(const Logger&)            = delete;
  Logger& operator=(const Logger&) = delete;

  void log(std::string_view msg) {
    std::lock_guard lock{mu_};
    out_ << msg << '\\n';
    out_.flush();
  }
};`,
      },
      {
        title: 'Usage Across Subsystems',
        description: 'Every subsystem uses the same instance — no coordination code needed, no header passing a shared pointer around.',
        code: `// subsystem_a.cpp — no include of subsystem_b needed
void SubsystemA::process() {
  Logger::instance().log("[A] process started");
  // ... work ...
  Logger::instance().log("[A] process done");
}

// subsystem_b.cpp — completely independent file
void SubsystemB::run() {
  Logger::instance().log("[B] run started");
  // ... work ...
}

// main.cpp
int main() {
  // No setup needed — first call constructs the logger
  Logger::instance().log("=== Application start ===");
  SubsystemA a; a.process();
  SubsystemB b; b.run();
  Logger::instance().log("=== Application end ===");
}
// All writes go to the same file, mutex-protected`,
      },
    ],
    cpp: `#include <mutex>
#include <fstream>
#include <string_view>
#include <iostream>

class Logger {
  std::mutex    mu_;
  std::ofstream out_;

  Logger() : out_("app.log", std::ios::app) {}

public:
  static Logger& instance() {
    static Logger inst;  // thread-safe since C++11
    return inst;
  }

  Logger(const Logger&)            = delete;
  Logger& operator=(const Logger&) = delete;

  void log(std::string_view msg) {
    std::lock_guard lock{mu_};
    out_ << msg << '\\n';
    out_.flush();
  }
};

// Any file, any thread — same object
void worker(int id) {
  Logger::instance().log(
    "worker " + std::to_string(id) + " started");
}

int main() {
  Logger::instance().log("=== start ===");
  std::thread t1(worker, 1);
  std::thread t2(worker, 2);
  t1.join(); t2.join();
  Logger::instance().log("=== end ===");
}`,
    realWorld: [
      { context: 'Thread pools',      example: 'A global worker pool constructed once at startup — all subsystems submit tasks to the same pool.' },
      { context: 'Logging systems',   example: "Valgrind's log sink, production loggers like spdlog's default logger — one sink, all writers." },
      { context: 'Hardware drivers',  example: 'A GPU device handle is initialized once — reopening the device for every subsystem would fail or leak.' },
      { context: 'Config registry',   example: 'Parsed YAML config loaded once at boot — every module reads from the same registry without file I/O.' },
    ],
  },

  /* ─── VISITOR ───────────────────────────────────────────────────── */
  {
    id: 'visitor',
    name: 'Visitor',
    category: 'behavioral',
    tagline: 'Add operations to objects without modifying their classes.',
    intent: 'Represent an operation to be performed on elements of an object structure. Visitor lets you define a new operation without changing the classes of the elements on which it operates.',
    problem: 'You have a stable object structure (AST nodes, scene graph objects) and you need to add many unrelated operations over time — type checking, code generation, pretty printing, optimization. Adding each operation as a method to every node class pollutes the classes and requires recompiling the entire hierarchy for each new feature.',
    participants: ['Visitor', 'ConcreteVisitor', 'Element', 'ConcreteElement', 'ObjectStructure'],
    steps: [
      { num: 1, label: 'Element interface',  detail: 'Each Element type declares accept(Visitor&). This is the only method elements need to know about visitors.' },
      { num: 2, label: 'Visitor interface',  detail: 'Visitor declares a visit() overload for each Element type. Concrete visitors implement all overloads.' },
      { num: 3, label: 'Double dispatch',    detail: 'element.accept(visitor) calls visitor.visit(*this) — first dispatch on element type, second on visitor type.' },
      { num: 4, label: 'New operation',      detail: 'Add TypeChecker: implement visit(NumberExpr&) and visit(BinaryExpr&). Zero AST node files modified.' },
      { num: 5, label: 'Walk structure',     detail: 'ObjectStructure (e.g. the AST) calls accept() on each node. Visitor accumulates results across the traversal.' },
    ],
    snippets: [
      {
        title: 'Without Visitor',
        description: 'Every new operation adds methods to every node class. Adding code generation touches every AST node file.',
        code: `// BAD: operations scattered across node classes
struct NumberExpr {
  int value;
  void print()      { std::cout << value; }
  void type_check() { /* always int */ }
  std::string codegen() { return std::to_string(value); }
  // Add optimization? Add another method to EVERY node.
};

struct BinaryExpr {
  char op; ASTNode *lhs, *rhs;
  void print()      { lhs->print(); std::cout<<op; rhs->print(); }
  void type_check() { lhs->type_check(); rhs->type_check(); /*...*/ }
  std::string codegen() { /* ... */ }
  // Each new operation requires modifying all node types
};`,
      },
      {
        title: 'Element & Visitor Interfaces',
        description: 'Elements declare accept() once. New operations are new Visitor classes — elements untouched.',
        code: `// Forward declarations
struct NumberExpr; struct BinaryExpr; struct CallExpr;

// Visitor — one visit() per element type
struct ASTVisitor {
  virtual void visit(NumberExpr&) = 0;
  virtual void visit(BinaryExpr&) = 0;
  virtual void visit(CallExpr&)   = 0;
  virtual ~ASTVisitor()           = default;
};

// Element base
struct ASTNode {
  virtual void accept(ASTVisitor&) = 0;
  virtual ~ASTNode()               = default;
};

struct NumberExpr : ASTNode {
  int value;
  // accept() is the ONLY visitor-related method here
  void accept(ASTVisitor& v) override { v.visit(*this); }
};

struct BinaryExpr : ASTNode {
  char op; ASTNode *lhs, *rhs;
  void accept(ASTVisitor& v) override { v.visit(*this); }
};`,
      },
      {
        title: 'Multiple Visitors',
        description: 'Three separate passes (print, type-check, codegen) — each a new class. AST node files never reopened.',
        code: `// Operation 1: pretty printer
struct ASTPrinter : ASTVisitor {
  void visit(NumberExpr& n) override {
    std::cout << n.value;
  }
  void visit(BinaryExpr& b) override {
    std::cout << '(';
    b.lhs->accept(*this);
    std::cout << b.op;
    b.rhs->accept(*this);
    std::cout << ')';
  }
  void visit(CallExpr& c) override { /* ... */ }
};

// Operation 2: type checker — new class, zero node changes
struct TypeChecker : ASTVisitor {
  std::string result_type;
  void visit(NumberExpr&)  override { result_type = "int"; }
  void visit(BinaryExpr& b) override {
    b.lhs->accept(*this);
    auto ltype = result_type;
    b.rhs->accept(*this);
    if (ltype != result_type) throw std::runtime_error("type mismatch");
  }
  void visit(CallExpr& c) override { /* ... */ }
};

// Use both on the same tree
ASTPrinter printer;  root->accept(printer);
TypeChecker checker; root->accept(checker);`,
      },
    ],
    cpp: `#include <iostream>
#include <stdexcept>
#include <memory>

struct NumberExpr; struct BinaryExpr;

struct ASTVisitor {
  virtual void visit(NumberExpr&) = 0;
  virtual void visit(BinaryExpr&) = 0;
  virtual ~ASTVisitor() = default;
};

struct ASTNode {
  virtual void accept(ASTVisitor&) = 0;
  virtual ~ASTNode() = default;
};

struct NumberExpr : ASTNode {
  int value;
  explicit NumberExpr(int v) : value(v) {}
  void accept(ASTVisitor& v) override { v.visit(*this); }
};

struct BinaryExpr : ASTNode {
  char      op;
  ASTNode*  lhs;
  ASTNode*  rhs;
  BinaryExpr(char o, ASTNode* l, ASTNode* r)
    : op(o), lhs(l), rhs(r) {}
  void accept(ASTVisitor& v) override { v.visit(*this); }
};

struct ASTPrinter : ASTVisitor {
  void visit(NumberExpr& n) override {
    std::cout << n.value;
  }
  void visit(BinaryExpr& b) override {
    std::cout << '(';
    b.lhs->accept(*this);
    std::cout << b.op;
    b.rhs->accept(*this);
    std::cout << ')';
  }
};

int main() {
  // AST for: (3 + 4) * 2
  NumberExpr three{3}, four{4}, two{2};
  BinaryExpr add{'+', &three, &four};
  BinaryExpr mul{'*', &add, &two};

  ASTPrinter printer;
  mul.accept(printer);   // prints: ((3+4)*2)
}`,
    realWorld: [
      { context: 'Compilers (LLVM/Clang)', example: 'AST passes (type checker, const folder, codegen) are Visitors — new passes add no fields to AST nodes.' },
      { context: 'MDL Compiler',           example: 'Semantic analysis, AST printer, and code emitter are three Visitors over the same parse tree.' },
      { context: 'XML/JSON processors',    example: 'A SAX-style visitor walks the document tree; different visitors extract, validate, or transform.' },
      { context: 'Game engines',           example: 'Scene graph Visitor computes bounding boxes, renders, or serializes without touching entity classes.' },
    ],
  },

  /* ─── DECORATOR ─────────────────────────────────────────────────── */
  {
    id: 'decorator',
    name: 'Decorator',
    category: 'structural',
    tagline: 'Wrap an object to add behavior without subclassing.',
    intent: 'Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.',
    problem: "Inheritance for extending behavior leads to a class explosion: BufferedEncryptedCompressedStream, UnbufferedEncryptedStream, BufferedStream... every combination needs its own class. You can't add buffering to an existing object at runtime — you'd have to create a new instance.",
    participants: ['Component', 'ConcreteComponent', 'Decorator', 'ConcreteDecorator'],
    steps: [
      { num: 1, label: 'Component interface', detail: 'Stream interface defines read()/write(). All concrete streams and decorators implement this exact interface.' },
      { num: 2, label: 'Base component',      detail: 'FileStream is the root — it does actual I/O from a file descriptor.' },
      { num: 3, label: 'Decorator base',      detail: 'StreamDecorator stores an inner_ Stream pointer and forwards calls by default. Subclasses add behavior before or after.' },
      { num: 4, label: 'Concrete decorators', detail: 'BufferedStream adds a read buffer. CryptoStream decrypts after reading. Each wraps inner_ and calls inner_->read().' },
      { num: 5, label: 'Compose at runtime',  detail: 'CryptoStream(BufferedStream(FileStream(fd))) — layers applied at construction. Same interface throughout.' },
    ],
    snippets: [
      {
        title: 'Without Decorator',
        description: 'Every combination of features requires its own class. 3 features × combinations = 7 classes minimum.',
        code: `// BAD: class explosion with inheritance
class Stream              { virtual size_t read(char*, size_t) = 0; };
class FileStream          : public Stream { /* raw I/O */ };
class BufferedStream      : public Stream { /* buffered I/O */ };
class CryptoStream        : public Stream { /* encrypted I/O */ };
class BufferedCrypto      : public Stream { /* buffered + encrypted */ };
class CompressedStream    : public Stream { /* compressed I/O */ };
class BufferedCompressed  : public Stream { /* buffered + compressed */ };
class AllThree            : public Stream { /* all three */ };
// Add a 4th feature? Double the subclasses again.`,
      },
      {
        title: 'Decorator Structure',
        description: 'Decorator holds the inner component and forwards by default. Subclasses intercept one method and add exactly one concern.',
        code: `struct Stream {
  virtual size_t read(char* buf, size_t n)  = 0;
  virtual size_t write(const char* buf, size_t n) = 0;
  virtual ~Stream() = default;
};

struct FileStream : Stream {
  int fd_;
  explicit FileStream(int fd) : fd_(fd) {}
  size_t read(char* buf, size_t n) override {
    return ::read(fd_, buf, n);
  }
  size_t write(const char* buf, size_t n) override {
    return ::write(fd_, buf, n);
  }
};

// Decorator base — transparent by default
struct StreamDecorator : Stream {
  std::unique_ptr<Stream> inner_;
  explicit StreamDecorator(std::unique_ptr<Stream> s)
    : inner_(std::move(s)) {}

  size_t read(char* buf, size_t n) override {
    return inner_->read(buf, n);  // forward by default
  }
  size_t write(const char* buf, size_t n) override {
    return inner_->write(buf, n);
  }
};`,
      },
      {
        title: 'Composing Decorators',
        description: 'Stack layers in any order at runtime. Add a new concern (compression) without touching any existing class.',
        code: `struct BufferedStream : StreamDecorator {
  char   buf_[4096];
  size_t avail_ = 0, pos_ = 0;
  using StreamDecorator::StreamDecorator;

  size_t read(char* out, size_t n) override {
    if (avail_ == 0) {
      avail_ = inner_->read(buf_, sizeof(buf_));
      pos_ = 0;
    }
    size_t take = std::min(n, avail_);
    std::memcpy(out, buf_ + pos_, take);
    pos_ += take; avail_ -= take;
    return take;
  }
};

struct CryptoStream : StreamDecorator {
  using StreamDecorator::StreamDecorator;
  size_t read(char* out, size_t n) override {
    size_t r = inner_->read(out, n);
    for (size_t i = 0; i < r; ++i) out[i] ^= 0xAB; // XOR decrypt
    return r;
  }
};

// Compose at runtime — any order, any combination
auto stream = std::make_unique<CryptoStream>(
               std::make_unique<BufferedStream>(
                std::make_unique<FileStream>(fd)));
stream->read(buf, 1024); // FileStream → Buffer → Decrypt`,
      },
    ],
    cpp: `#include <memory>
#include <cstring>
#include <algorithm>
#include <unistd.h>

struct Stream {
  virtual size_t read(char* buf, size_t n) = 0;
  virtual ~Stream() = default;
};

struct FileStream : Stream {
  int fd_;
  explicit FileStream(int fd) : fd_(fd) {}
  size_t read(char* buf, size_t n) override {
    ssize_t r = ::read(fd_, buf, n);
    return r < 0 ? 0 : static_cast<size_t>(r);
  }
};

struct StreamDecorator : Stream {
  std::unique_ptr<Stream> inner_;
  explicit StreamDecorator(std::unique_ptr<Stream> s)
    : inner_(std::move(s)) {}
  size_t read(char* buf, size_t n) override {
    return inner_->read(buf, n);
  }
};

struct BufferedStream : StreamDecorator {
  char   buf_[4096];
  size_t avail_ = 0, pos_ = 0;
  using StreamDecorator::StreamDecorator;
  size_t read(char* out, size_t n) override {
    if (avail_ == 0) { avail_ = inner_->read(buf_, 4096); pos_ = 0; }
    size_t take = std::min(n, avail_);
    std::memcpy(out, buf_ + pos_, take);
    pos_ += take; avail_ -= take;
    return take;
  }
};

struct CryptoStream : StreamDecorator {
  using StreamDecorator::StreamDecorator;
  size_t read(char* out, size_t n) override {
    size_t r = inner_->read(out, n);
    for (size_t i = 0; i < r; ++i) out[i] ^= 0xAB;
    return r;
  }
};

// Usage: crypto( buffered( file ) )
// auto s = std::make_unique<CryptoStream>(
//            std::make_unique<BufferedStream>(
//             std::make_unique<FileStream>(fd)));`,
    realWorld: [
      { context: 'C++ I/O streams',    example: 'std::ifstream wrapped by boost::iostreams filtering — buffered, compressed, encrypted layers stacked.' },
      { context: 'Middleware stacks',  example: 'FastAPI/Express: auth → rate-limit → logging → handler. Each middleware wraps the next.' },
      { context: 'Python decorators',  example: '@lru_cache, @staticmethod — each wraps a function and adds caching or binding.' },
      { context: 'Network sockets',    example: 'Raw socket → TLS → buffering → compression. Same interface, composed at connection time.' },
    ],
  },

  /* ─── ADAPTER ───────────────────────────────────────────────────── */
  {
    id: 'adapter',
    name: 'Adapter',
    category: 'structural',
    tagline: 'Make incompatible interfaces work together.',
    intent: 'Convert the interface of a class into another interface that clients expect. Adapter lets classes work together that could not otherwise because of incompatible interfaces.',
    problem: 'You have a useful class (legacy C simulator) but its interface is incompatible with what the rest of your system expects (modern C++ Simulator interface). You cannot modify the legacy code — it is third-party, generated, or too risky to change.',
    participants: ['Target', 'Adapter', 'Adaptee', 'Client'],
    steps: [
      { num: 1, label: 'Target interface',  detail: 'Define the interface your system expects: Simulator with start(), step(), stop().' },
      { num: 2, label: 'Adaptee exists',   detail: 'LegacySimulator has init_sim(argc,argv), step_sim()→int, close_sim() — incompatible names and signatures.' },
      { num: 3, label: 'Adapter wraps',    detail: 'LegacySimAdapter implements Target (Simulator) and holds a reference to the Adaptee (LegacySimulator).' },
      { num: 4, label: 'Translation',      detail: 'Adapter::start() calls legacy_.init_sim(). Adapter::step() calls legacy_.step_sim() and converts the return value.' },
      { num: 5, label: 'Client unaware',   detail: 'Client receives a Simulator& and calls start()/step()/stop(). Has no idea the legacy C API is underneath.' },
    ],
    snippets: [
      {
        title: 'Without Adapter',
        description: 'Client must know about both interfaces and do the translation itself — duplicated across every call site.',
        code: `// BAD: client does translation manually everywhere
void run_simulation(LegacySimulator& legacy) {
  legacy.init_sim(0, nullptr);  // remember: argc/argv
  while (legacy.step_sim() == 0) {}  // remember: 0 = ok
  legacy.close_sim();
  // Any new caller must repeat this translation.
  // Change LegacySimulator API? Update every call site.
}

// And modern code cannot use it polymorphically:
void run(Simulator& sim);  // expects modern interface
LegacySimulator ls;
run(ls);  // compile error — wrong type`,
      },
      {
        title: 'Target + Adaptee',
        description: 'The Target interface is what the system expects. The Adaptee is what we have. Neither changes.',
        code: `// Target: what the system expects (modern)
struct Simulator {
  virtual void start() = 0;
  virtual bool step()  = 0;   // true = continue
  virtual void stop()  = 0;
  virtual ~Simulator() = default;
};

// Adaptee: what exists (legacy C-style API)
struct LegacySimulator {
  void init_sim(int argc, char** argv) { /* ... */ }
  int  step_sim()                      { return 0; } // 0=ok,-1=done
  void close_sim()                     { /* ... */ }
};`,
      },
      {
        title: 'Adapter Implementation',
        description: 'Adapter is thin glue — it translates calls and lives between the two worlds without modifying either.',
        code: `struct LegacySimAdapter : Simulator {
  LegacySimulator& legacy_;
  explicit LegacySimAdapter(LegacySimulator& l) : legacy_(l) {}

  void start() override { legacy_.init_sim(0, nullptr); }
  bool step()  override { return legacy_.step_sim() == 0; }
  void stop()  override { legacy_.close_sim(); }
};

// Client code — only knows Simulator&
void run(Simulator& sim) {
  sim.start();
  while (sim.step()) { /* simulation tick */ }
  sim.stop();
}

// Wire them together at the boundary (main.cpp / factory)
LegacySimulator   legacy_sim;
LegacySimAdapter  adapter{legacy_sim};
run(adapter);   // client sees Simulator& — unaware of legacy`,
      },
    ],
    cpp: `#include <iostream>

struct Simulator {
  virtual void start() = 0;
  virtual bool step()  = 0;
  virtual void stop()  = 0;
  virtual ~Simulator() = default;
};

struct LegacySimulator {
  int ticks_ = 0;
  void init_sim(int, char**) {
    ticks_ = 0;
    std::cout << "[legacy] init\\n";
  }
  int step_sim() {
    if (ticks_++ < 3) {
      std::cout << "[legacy] tick " << ticks_ << "\\n";
      return 0;   // 0 = continue
    }
    return -1;    // -1 = done
  }
  void close_sim() { std::cout << "[legacy] close\\n"; }
};

struct LegacySimAdapter : Simulator {
  LegacySimulator& l_;
  explicit LegacySimAdapter(LegacySimulator& l) : l_(l) {}

  void start() override { l_.init_sim(0, nullptr); }
  bool step()  override { return l_.step_sim() == 0; }
  void stop()  override { l_.close_sim(); }
};

void run(Simulator& sim) {
  sim.start();
  while (sim.step()) {}
  sim.stop();
}

int main() {
  LegacySimulator   legacy;
  LegacySimAdapter  adapter{legacy};
  run(adapter);
}`,
    realWorld: [
      { context: 'C++ STL',              example: 'std::stack/std::queue adapt std::deque to LIFO/FIFO interfaces.' },
      { context: 'Hardware abstraction', example: 'A HAL adapter wraps a vendor FPGA SDK behind a uniform register-mapped interface.' },
      { context: 'Legacy EDA',           example: 'A Tcl API adapter wraps a C simulation engine for modern C++ tooling to call uniformly.' },
      { context: 'Third-party SDKs',     example: 'libcurl C API wrapped behind a modern C++ RAII interface with futures and std::error_code.' },
    ],
  },

  /* ─── FACADE ────────────────────────────────────────────────────── */
  {
    id: 'facade',
    name: 'Facade',
    category: 'structural',
    tagline: 'One clean interface over a complex subsystem.',
    intent: 'Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.',
    problem: 'Using a complex subsystem directly requires knowing dozens of classes, their initialization order, and their interdependencies. Client code becomes tightly coupled to implementation details. Every new caller must repeat the same orchestration boilerplate.',
    participants: ['Facade', 'SubsystemA', 'SubsystemB', 'SubsystemC'],
    steps: [
      { num: 1, label: 'Complex subsystem', detail: 'EventScheduler, BarrierSync, Profiler, ResultWriter — each has its own API and must be used in the right order.' },
      { num: 2, label: 'Facade owns them',  detail: 'SimulationEngine (Facade) instantiates and owns all subsystem components. Client never constructs them.' },
      { num: 3, label: 'One entry point',   detail: 'Facade exposes run(events) — a single high-level method that covers the full pipeline.' },
      { num: 4, label: 'Orchestration',     detail: 'Internally: profiler.start() → schedule all events → barrier.sync(threads) → writer.write(profiler.report()).' },
      { num: 5, label: 'Client simplicity', detail: 'Client drops from 15+ lines of setup and ordering logic to one call: engine.run(events). Subsystems remain accessible if needed.' },
    ],
    snippets: [
      {
        title: 'Without Facade',
        description: 'Every caller must know the correct initialization and call order. One wrong step corrupts results.',
        code: `// BAD: client orchestrates everything manually
void run_simulation(std::span<Event> events, int threads) {
  EventScheduler scheduler;
  BarrierSync    barrier;
  Profiler       profiler;
  ResultWriter   writer;

  profiler.start();                    // must be first
  for (auto& e : events)
    scheduler.schedule(e);             // then schedule
  barrier.sync(threads);               // then sync
  auto report = profiler.report();     // then collect
  writer.write(report);                // then write
  // Every caller copy-pastes this block.
  // Get order wrong? Silent bad results.
}`,
      },
      {
        title: 'Facade Class',
        description: 'Facade encapsulates the orchestration. Client sees one method. Order and dependencies are enforced internally.',
        code: `class SimulationEngine {
  EventScheduler scheduler_;
  BarrierSync    barrier_;
  Profiler       profiler_;
  ResultWriter   writer_;
  int            threads_;

public:
  explicit SimulationEngine(int threads)
    : threads_(threads) {}

  // The entire pipeline behind one call
  void run(std::span<Event> events) {
    profiler_.start();
    for (auto& e : events)
      scheduler_.schedule(e);
    barrier_.sync(threads_);
    writer_.write(profiler_.report());
  }

  // Subsystems still accessible for advanced use
  Profiler& profiler() { return profiler_; }
};`,
      },
      {
        title: 'Client Usage',
        description: 'Client constructs one object and makes one call. Subsystem changes are invisible to the client.',
        code: `// Before Facade: 15 lines, error-prone ordering
// After Facade:
SimulationEngine engine{8};  // 8 threads
engine.run(events);           // entire pipeline

// Want profiler data? Still accessible:
auto& prof = engine.profiler();
std::cout << "events processed: "
          << prof.total_events() << "\\n";

// Different configurations — same interface:
SimulationEngine debug_engine{1};
SimulationEngine bench_engine{32};
debug_engine.run(small_events);
bench_engine.run(large_events);`,
      },
    ],
    cpp: `#include <iostream>
#include <vector>
#include <span>
#include <string>

struct Event { int id; double time; };

struct EventScheduler {
  int count_ = 0;
  void schedule(Event e) { ++count_; }
  int count() const { return count_; }
};

struct BarrierSync {
  void sync(int threads) {
    std::cout << "[barrier] syncing " << threads << " threads\\n";
  }
};

struct Profiler {
  int events_ = 0;
  void start() {}
  void record(int n) { events_ = n; }
  std::string report() {
    return "events=" + std::to_string(events_);
  }
};

struct ResultWriter {
  void write(const std::string& r) {
    std::cout << "[result] " << r << "\\n";
  }
};

class SimulationEngine {
  EventScheduler scheduler_;
  BarrierSync    barrier_;
  Profiler       profiler_;
  ResultWriter   writer_;
  int            threads_;
public:
  explicit SimulationEngine(int t) : threads_(t) {}

  void run(std::span<Event> events) {
    profiler_.start();
    for (auto& e : events) scheduler_.schedule(e);
    barrier_.sync(threads_);
    profiler_.record(scheduler_.count());
    writer_.write(profiler_.report());
  }
};

int main() {
  std::vector<Event> events{{1,0.1},{2,0.2},{3,0.3}};
  SimulationEngine engine{4};
  engine.run(events);
}`,
    realWorld: [
      { context: 'Compiler front-ends', example: 'clang::CompilerInstance drives lexer, parser, sema, codegen, and diagnostics via one object.' },
      { context: 'OpenGL / Vulkan',     example: 'GLFW/GLEW hide 50+ platform-specific calls needed to open a window and get a rendering context.' },
      { context: 'OS system calls',     example: 'POSIX stdio (fopen/fread/fclose) is a Facade over open/read/close/lseek with hidden buffering.' },
      { context: 'Simulation engines',  example: 'SimEngine::run_all() drives event scheduling, barrier sync, profiler, and serialization behind one call.' },
    ],
  },
]

export const categoryLabel: Record<Category, string> = {
  creational: 'Creational',
  structural: 'Structural',
  behavioral: 'Behavioral',
}

export const categoryColor: Record<Category, string> = {
  creational: '#79c0ff',
  structural: '#d2a8ff',
  behavioral: '#7dd3b0',
}
