export type Category = 'creational' | 'structural' | 'behavioral'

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
  participants: string[]
  realWorld: RealWorldUsage[]
  cpp: string
}

export const patterns: Pattern[] = [
  {
    id: 'observer',
    name: 'Observer',
    category: 'behavioral',
    tagline: 'One state change, many listeners notified automatically.',
    intent:
      'Define a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.',
    participants: ['Subject', 'Observer', 'ConcreteSubject', 'ConcreteObserver'],
    realWorld: [
      { context: 'EDA simulators', example: "Xcelium's event-driven propagation — a signal change notifies all sensitive processes." },
      { context: 'Qt framework', example: 'Signals and slots: a button click notifies any number of connected slot functions.' },
      { context: 'Node.js', example: "EventEmitter: fs.ReadStream emits 'data' and 'end' events to all registered listeners." },
      { context: 'Financial systems', example: 'A stock price feed notifies multiple strategy engines and risk monitors simultaneously.' },
    ],
    cpp: `#include <functional>
#include <vector>
#include <string>

class Subject {
  std::vector<std::function<void(int)>> observers_;
public:
  void subscribe(std::function<void(int)> cb) {
    observers_.push_back(std::move(cb));
  }
  void set_value(int v) {
    for (auto& cb : observers_) cb(v);
  }
};

// Usage
Subject signal;
signal.subscribe([](int v){ std::cout << "Logger: " << v; });
signal.subscribe([](int v){ std::cout << "Display: " << v; });
signal.set_value(42); // both observers fire`,
  },

  {
    id: 'strategy',
    name: 'Strategy',
    category: 'behavioral',
    tagline: 'Swap algorithms at runtime without changing the caller.',
    intent:
      'Define a family of algorithms, encapsulate each one, and make them interchangeable. Strategy lets the algorithm vary independently from clients that use it.',
    participants: ['Context', 'Strategy', 'ConcreteStrategyA', 'ConcreteStrategyB'],
    realWorld: [
      { context: 'C++ standard library', example: 'std::sort accepts a comparator — the sort algorithm is fixed, the ordering strategy is injected.' },
      { context: 'Multicore simulators', example: 'Celeris plugs in CoarseGrained, FineGrained, or Atomic sync strategy without changing the engine loop.' },
      { context: 'Payment gateways', example: 'A checkout service switches between Stripe, PayPal, or Razorpay by replacing the payment strategy object.' },
      { context: 'Compression codecs', example: 'A file archiver selects zstd, lz4, or brotli at runtime — all share the same compress/decompress interface.' },
    ],
    cpp: `struct SyncStrategy {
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
  void lock()   override { while (f_.test_and_set()); }
  void unlock() override { f_.clear(); }
};

class SimEngine {
  std::unique_ptr<SyncStrategy> sync_;
public:
  explicit SimEngine(std::unique_ptr<SyncStrategy> s)
    : sync_(std::move(s)) {}
  void run() { sync_->lock(); /*...*/ sync_->unlock(); }
};`,
  },

  {
    id: 'command',
    name: 'Command',
    category: 'behavioral',
    tagline: 'Wrap requests as objects — queue, log, and undo them.',
    intent:
      'Encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations.',
    participants: ['Command', 'ConcreteCommand', 'Invoker', 'Receiver'],
    realWorld: [
      { context: 'Text editors', example: 'Every edit (insert, delete, format) is a Command object stored in a stack — Ctrl+Z pops and calls undo().' },
      { context: 'EDA tools', example: 'Schematic changes are Command objects; the tool can replay or roll back a design session step by step.' },
      { context: 'Transaction queues', example: 'A job scheduler queues Command objects; workers dequeue and execute them — retries call execute() again.' },
      { context: 'Macro recording', example: 'IDE macros record each action as a Command; playback replays the sequence deterministically.' },
    ],
    cpp: `struct Command {
  virtual void execute() = 0;
  virtual void undo()    = 0;
  virtual ~Command() = default;
};

struct InsertTextCmd : Command {
  std::string& doc_;
  std::string  text_;
  size_t       pos_;

  void execute() override { doc_.insert(pos_, text_); }
  void undo()    override { doc_.erase(pos_, text_.size()); }
};

class CommandHistory {
  std::stack<std::unique_ptr<Command>> history_;
public:
  void execute(std::unique_ptr<Command> cmd) {
    cmd->execute();
    history_.push(std::move(cmd));
  }
  void undo() {
    if (!history_.empty()) {
      history_.top()->undo();
      history_.pop();
    }
  }
};`,
  },

  {
    id: 'factory',
    name: 'Factory Method',
    category: 'creational',
    tagline: 'Let subclasses decide which class to instantiate.',
    intent:
      'Define an interface for creating an object, but let subclasses decide which class to instantiate. Factory Method lets a class defer instantiation to subclasses.',
    participants: ['Creator', 'ConcreteCreator', 'Product', 'ConcreteProduct'],
    realWorld: [
      { context: 'Compiler front-ends', example: 'A parser factory creates Lexer, Parser, or ASTBuilder depending on the input language dialect.' },
      { context: 'LLVM', example: 'IRBuilder::Create* methods are factory methods that produce IR instruction objects for the current basic block.' },
      { context: 'Database drivers', example: 'A DriverManager::getConnection() returns a MySQLConnection or PostgresConnection based on the connection string.' },
      { context: 'UI toolkits', example: 'A cross-platform widget factory creates WinButton on Windows and GTKButton on Linux — same creator interface.' },
    ],
    cpp: `struct Token { enum Type { INT, FLOAT, IDENT } type; std::string val; };

struct Lexer {
  virtual std::unique_ptr<Token> next_token() = 0;
  virtual ~Lexer() = default;
};

struct CLexer : Lexer {
  std::unique_ptr<Token> next_token() override { /*...*/ }
};
struct VerilogLexer : Lexer {
  std::unique_ptr<Token> next_token() override { /*...*/ }
};

// Factory Method
struct ParserFactory {
  virtual std::unique_ptr<Lexer> make_lexer() = 0;
};

struct CParserFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<CLexer>();
  }
};

struct VerilogParserFactory : ParserFactory {
  std::unique_ptr<Lexer> make_lexer() override {
    return std::make_unique<VerilogLexer>();
  }
};`,
  },

  {
    id: 'builder',
    name: 'Builder',
    category: 'creational',
    tagline: 'Construct complex objects step by step.',
    intent:
      'Separate the construction of a complex object from its representation so that the same construction process can create different representations.',
    participants: ['Builder', 'ConcreteBuilder', 'Director', 'Product'],
    realWorld: [
      { context: 'SQL query builders', example: 'QueryBuilder.select("*").from("events").where("t > 0").limit(100).build() — each step is optional and ordered.' },
      { context: 'Protobuf / gRPC', example: "MessageLite::Builder assembles fields step by step before calling build() to produce an immutable message." },
      { context: 'Simulation config', example: 'SimConfigBuilder sets thread count, event limit, sync mode, and verbosity before constructing the engine.' },
      { context: 'HTTP clients', example: 'libcurl easy API — set options step by step (URL, headers, timeout, auth), then curl_easy_perform().' },
    ],
    cpp: `struct SimConfig {
  int  threads   = 1;
  int  events    = 10000;
  bool verbose   = false;
  std::string sync_mode = "coarse";
};

class SimConfigBuilder {
  SimConfig cfg_;
public:
  SimConfigBuilder& threads(int n)   { cfg_.threads = n;   return *this; }
  SimConfigBuilder& events(int n)    { cfg_.events  = n;   return *this; }
  SimConfigBuilder& verbose()        { cfg_.verbose = true; return *this; }
  SimConfigBuilder& sync(std::string m){ cfg_.sync_mode = m; return *this; }
  SimConfig build() { return cfg_; }
};

// Usage
auto cfg = SimConfigBuilder{}
  .threads(8)
  .events(1'000'000)
  .sync("fine_grained")
  .verbose()
  .build();`,
  },

  {
    id: 'singleton',
    name: 'Singleton',
    category: 'creational',
    tagline: 'Exactly one instance, globally accessible.',
    intent:
      'Ensure a class has only one instance and provide a global point of access to it.',
    participants: ['Singleton'],
    realWorld: [
      { context: 'Thread pools', example: 'A global worker pool is created once at startup; all subsystems submit tasks to the same pool.' },
      { context: 'Logging systems', example: "Valgrind's log sink, GDB's MI output, and most production loggers are singletons keyed to one output stream." },
      { context: 'Hardware drivers', example: "A GPU device handle or PCIe DMA controller is initialized once — multiple singleton accessors don't re-open the device." },
      { context: 'Config registry', example: 'A parsed INI/YAML config is loaded once at boot; every module reads from the same singleton registry.' },
    ],
    cpp: `class Logger {
  Logger() = default;
  std::mutex mu_;
  std::ofstream out_{"app.log"};
public:
  // Thread-safe, guaranteed by C++11 static init
  static Logger& instance() {
    static Logger inst;
    return inst;
  }

  Logger(const Logger&)            = delete;
  Logger& operator=(const Logger&) = delete;

  void log(std::string_view msg) {
    std::lock_guard lock{mu_};
    out_ << msg << '\\n';
  }
};

// Usage from anywhere
Logger::instance().log("Simulation started");
Logger::instance().log("Event dispatched");`,
  },

  {
    id: 'visitor',
    name: 'Visitor',
    category: 'behavioral',
    tagline: 'Add operations to objects without modifying their classes.',
    intent:
      'Represent an operation to be performed on elements of an object structure. Visitor lets you define a new operation without changing the classes of the elements on which it operates.',
    participants: ['Visitor', 'ConcreteVisitor', 'Element', 'ConcreteElement', 'ObjectStructure'],
    realWorld: [
      { context: 'Compilers (LLVM/Clang)', example: 'AST passes (type checker, constant folder, code gen) are Visitors — new passes add no fields to AST node classes.' },
      { context: 'MDL Compiler (this project)', example: 'Semantic analysis, AST printer, and code emitter are three separate Visitors over the same parse tree.' },
      { context: 'XML/JSON processors', example: 'A SAX-style visitor walks the document tree; different visitors extract, validate, or transform nodes.' },
      { context: 'Game engines', example: 'A scene graph Visitor computes bounding boxes, renders, or serializes — without touching entity class definitions.' },
    ],
    cpp: `struct NumberExpr; struct BinaryExpr;

struct ASTVisitor {
  virtual void visit(NumberExpr&) = 0;
  virtual void visit(BinaryExpr&) = 0;
};

struct ASTNode {
  virtual void accept(ASTVisitor&) = 0;
  virtual ~ASTNode() = default;
};

struct NumberExpr : ASTNode {
  int value;
  void accept(ASTVisitor& v) override { v.visit(*this); }
};

struct BinaryExpr : ASTNode {
  char op; ASTNode *lhs, *rhs;
  void accept(ASTVisitor& v) override { v.visit(*this); }
};

// A new operation — no AST class modified
struct TypeChecker : ASTVisitor {
  void visit(NumberExpr& n) override { /* always int */ }
  void visit(BinaryExpr& b) override {
    b.lhs->accept(*this);
    b.rhs->accept(*this);
    /* check op compatibility */
  }
};`,
  },

  {
    id: 'decorator',
    name: 'Decorator',
    category: 'structural',
    tagline: 'Wrap an object to add behavior without subclassing.',
    intent:
      'Attach additional responsibilities to an object dynamically. Decorators provide a flexible alternative to subclassing for extending functionality.',
    participants: ['Component', 'ConcreteComponent', 'Decorator', 'ConcreteDecorator'],
    realWorld: [
      { context: 'C++ I/O streams', example: 'std::ifstream wrapped by zlib stream wrapped by crypto stream — each layer adds one concern.' },
      { context: 'Middleware stacks', example: 'Express.js / FastAPI middleware chains: auth → rate-limit → logging → handler — each wraps the next.' },
      { context: 'Python decorators', example: '@lru_cache, @staticmethod, @functools.wraps — each wraps a function to add caching, binding, or metadata.' },
      { context: 'Network sockets', example: 'A raw socket decorated with TLS, then with a buffering layer, then with a compression layer — same interface throughout.' },
    ],
    cpp: `struct Stream {
  virtual size_t read(char* buf, size_t n) = 0;
  virtual ~Stream() = default;
};

struct FileStream : Stream {
  int fd_;
  explicit FileStream(int fd) : fd_(fd) {}
  size_t read(char* buf, size_t n) override {
    return ::read(fd_, buf, n);
  }
};

// Decorator base
struct StreamDecorator : Stream {
  std::unique_ptr<Stream> inner_;
  explicit StreamDecorator(std::unique_ptr<Stream> s)
    : inner_(std::move(s)) {}
};

struct BufferedStream : StreamDecorator {
  char   buf_[4096];
  size_t avail_ = 0, pos_ = 0;
  using StreamDecorator::StreamDecorator;
  size_t read(char* out, size_t n) override { /*...*/ }
};

struct CryptoStream : StreamDecorator {
  using StreamDecorator::StreamDecorator;
  size_t read(char* out, size_t n) override {
    size_t r = inner_->read(out, n);
    decrypt(out, r); // add behavior
    return r;
  }
};`,
  },

  {
    id: 'adapter',
    name: 'Adapter',
    category: 'structural',
    tagline: 'Make incompatible interfaces work together.',
    intent:
      'Convert the interface of a class into another interface that clients expect. Adapter lets classes work together that could not otherwise because of incompatible interfaces.',
    participants: ['Target', 'Adapter', 'Adaptee', 'Client'],
    realWorld: [
      { context: 'C++ STL', example: 'std::stack and std::queue are Adapters over std::deque — they restrict the interface to LIFO/FIFO semantics.' },
      { context: 'Hardware abstraction', example: 'A HAL adapter wraps a vendor FPGA SDK behind a uniform memory-mapped register interface.' },
      { context: 'Legacy EDA integration', example: 'A Tcl API adapter wraps an older C simulation engine so modern C++ tooling can call it through a standard interface.' },
      { context: 'Third-party SDKs', example: "An HTTP client adapter wraps libcurl's C API behind a modern C++ RAII interface with futures and error codes." },
    ],
    cpp: `// Existing (legacy) interface
struct LegacySimulator {
  void init_sim(int argc, char** argv) { /*...*/ }
  int  step_sim()                      { return 0; }
  void close_sim()                     { /*...*/ }
};

// Target interface the new system expects
struct Simulator {
  virtual void start() = 0;
  virtual bool step()  = 0;
  virtual void stop()  = 0;
  virtual ~Simulator() = default;
};

// Adapter
struct LegacySimAdapter : Simulator {
  LegacySimulator& legacy_;
  explicit LegacySimAdapter(LegacySimulator& l) : legacy_(l) {}

  void start() override { legacy_.init_sim(0, nullptr); }
  bool step()  override { return legacy_.step_sim() == 0; }
  void stop()  override { legacy_.close_sim(); }
};

// Client code uses Simulator* — unaware of legacy underneath
void run(Simulator& sim) {
  sim.start();
  while (sim.step()) {}
  sim.stop();
}`,
  },

  {
    id: 'facade',
    name: 'Facade',
    category: 'structural',
    tagline: 'One clean interface over a complex subsystem.',
    intent:
      'Provide a unified interface to a set of interfaces in a subsystem. Facade defines a higher-level interface that makes the subsystem easier to use.',
    participants: ['Facade', 'SubsystemA', 'SubsystemB', 'SubsystemC'],
    realWorld: [
      { context: 'Compiler front-ends', example: 'clang::CompilerInstance is a Facade — one object drives lexer, parser, sema, codegen, and diagnostics together.' },
      { context: 'OpenGL initialization', example: 'GLFW/GLEW provide a Facade over 50+ platform-specific calls needed to open a window and get a GL context.' },
      { context: 'OS system calls', example: 'POSIX stdio (fopen/fread/fclose) is a Facade over open/read/close/lseek — buffers and state hidden inside.' },
      { context: 'Simulation engines', example: 'A SimEngine::run_all() Facade drives event scheduling, barrier sync, profiler collection, and result serialization.' },
    ],
    cpp: `// Complex subsystem classes
class EventScheduler { public: void schedule(Event e); };
class BarrierSync    { public: void sync(int threads); };
class Profiler       { public: void start(); nlohmann::json report(); };
class ResultWriter   { public: void write(const nlohmann::json&); };

// Facade
class SimulationEngine {
  EventScheduler scheduler_;
  BarrierSync    barrier_;
  Profiler       profiler_;
  ResultWriter   writer_;
  int            threads_;
public:
  explicit SimulationEngine(int threads) : threads_(threads) {}

  // One call replaces 15 lines of orchestration
  void run(std::span<Event> events) {
    profiler_.start();
    for (auto& e : events) scheduler_.schedule(e);
    barrier_.sync(threads_);
    writer_.write(profiler_.report());
  }
};

// Client
SimulationEngine engine{8};
engine.run(events); // entire pipeline behind one call`,
  },
]

export const categoryLabel: Record<Category, string> = {
  creational: 'Creational',
  structural: 'Structural',
  behavioral: 'Behavioral',
}

export const categoryColor: Record<Category, string> = {
  creational: '#7dd3b0',
  structural: '#7ab8d4',
  behavioral: '#c4a8d4',
}
