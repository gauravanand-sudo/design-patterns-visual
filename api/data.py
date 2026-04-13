PATTERNS = [
    {
        "id": "observer",
        "name": "Observer",
        "category": "behavioral",
        "tagline": "One state change, many listeners notified automatically.",
        "intent": (
            "Define a one-to-many dependency between objects so that when one object changes state, "
            "all its dependents are notified and updated automatically."
        ),
        "participants": ["Subject", "Observer", "ConcreteSubject", "ConcreteObserver"],
        "real_world": [
            {"context": "EDA simulators", "example": "Xcelium's event-driven propagation — a signal change notifies all sensitive processes."},
            {"context": "Qt framework", "example": "Signals and slots: a button click notifies any number of connected slot functions."},
            {"context": "Node.js", "example": "EventEmitter: fs.ReadStream emits 'data' and 'end' events to all registered listeners."},
            {"context": "Financial systems", "example": "A stock price feed notifies multiple strategy engines and risk monitors simultaneously."},
        ],
    },
    {
        "id": "strategy",
        "name": "Strategy",
        "category": "behavioral",
        "tagline": "Swap algorithms at runtime without changing the caller.",
        "intent": (
            "Define a family of algorithms, encapsulate each one, and make them interchangeable. "
            "Strategy lets the algorithm vary independently from clients that use it."
        ),
        "participants": ["Context", "Strategy", "ConcreteStrategyA", "ConcreteStrategyB"],
        "real_world": [
            {"context": "C++ standard library", "example": "std::sort accepts a comparator — the sort algorithm is fixed, the ordering strategy is injected."},
            {"context": "Multicore simulators", "example": "Celeris plugs in CoarseGrained, FineGrained, or Atomic sync strategy without changing the engine loop."},
            {"context": "Payment gateways", "example": "A checkout service switches between Stripe, PayPal, or Razorpay by replacing the payment strategy object."},
            {"context": "Compression codecs", "example": "A file archiver selects zstd, lz4, or brotli at runtime — all share the same compress/decompress interface."},
        ],
    },
    {
        "id": "command",
        "name": "Command",
        "category": "behavioral",
        "tagline": "Wrap requests as objects — queue, log, and undo them.",
        "intent": (
            "Encapsulate a request as an object, thereby letting you parameterize clients with different requests, "
            "queue or log requests, and support undoable operations."
        ),
        "participants": ["Command", "ConcreteCommand", "Invoker", "Receiver"],
        "real_world": [
            {"context": "Text editors", "example": "Every edit is a Command object stored in a stack — Ctrl+Z pops and calls undo()."},
            {"context": "EDA tools", "example": "Schematic changes are Command objects; the tool can replay or roll back a design session step by step."},
            {"context": "Transaction queues", "example": "A job scheduler queues Command objects; workers dequeue and execute them."},
            {"context": "Macro recording", "example": "IDE macros record each action as a Command; playback replays the sequence deterministically."},
        ],
    },
    {
        "id": "factory",
        "name": "Factory Method",
        "category": "creational",
        "tagline": "Let subclasses decide which class to instantiate.",
        "intent": (
            "Define an interface for creating an object, but let subclasses decide which class to instantiate. "
            "Factory Method lets a class defer instantiation to subclasses."
        ),
        "participants": ["Creator", "ConcreteCreator", "Product", "ConcreteProduct"],
        "real_world": [
            {"context": "Compiler front-ends", "example": "A parser factory creates Lexer, Parser, or ASTBuilder depending on the input language dialect."},
            {"context": "LLVM", "example": "IRBuilder::Create* methods are factory methods that produce IR instruction objects."},
            {"context": "Database drivers", "example": "DriverManager::getConnection() returns a MySQLConnection or PostgresConnection based on the URL."},
            {"context": "UI toolkits", "example": "A cross-platform widget factory creates WinButton on Windows and GTKButton on Linux."},
        ],
    },
    {
        "id": "builder",
        "name": "Builder",
        "category": "creational",
        "tagline": "Construct complex objects step by step.",
        "intent": (
            "Separate the construction of a complex object from its representation so that the same construction "
            "process can create different representations."
        ),
        "participants": ["Builder", "ConcreteBuilder", "Director", "Product"],
        "real_world": [
            {"context": "SQL query builders", "example": "QueryBuilder.select('*').from('events').where('t > 0').limit(100).build()"},
            {"context": "Protobuf / gRPC", "example": "MessageLite::Builder assembles fields step by step before calling build() for an immutable message."},
            {"context": "Simulation config", "example": "SimConfigBuilder sets thread count, event limit, sync mode, and verbosity before constructing the engine."},
            {"context": "HTTP clients", "example": "libcurl: set options step by step (URL, headers, timeout, auth), then perform()."},
        ],
    },
    {
        "id": "singleton",
        "name": "Singleton",
        "category": "creational",
        "tagline": "Exactly one instance, globally accessible.",
        "intent": "Ensure a class has only one instance and provide a global point of access to it.",
        "participants": ["Singleton"],
        "real_world": [
            {"context": "Thread pools", "example": "A global worker pool is created once at startup; all subsystems submit tasks to the same pool."},
            {"context": "Logging systems", "example": "Valgrind's log sink and most production loggers are singletons keyed to one output stream."},
            {"context": "Hardware drivers", "example": "A GPU device handle is initialized once — multiple accessors don't re-open the device."},
            {"context": "Config registry", "example": "A parsed YAML config is loaded once at boot; every module reads from the same singleton registry."},
        ],
    },
    {
        "id": "visitor",
        "name": "Visitor",
        "category": "behavioral",
        "tagline": "Add operations to objects without modifying their classes.",
        "intent": (
            "Represent an operation to be performed on elements of an object structure. "
            "Visitor lets you define a new operation without changing the classes of the elements."
        ),
        "participants": ["Visitor", "ConcreteVisitor", "Element", "ConcreteElement", "ObjectStructure"],
        "real_world": [
            {"context": "Compilers (LLVM/Clang)", "example": "AST passes (type checker, constant folder, code gen) are Visitors — new passes add no fields to AST nodes."},
            {"context": "MDL Compiler", "example": "Semantic analysis, AST printer, and code emitter are three separate Visitors over the same parse tree."},
            {"context": "XML/JSON processors", "example": "A SAX-style visitor walks the document tree; different visitors extract, validate, or transform nodes."},
            {"context": "Game engines", "example": "A scene graph Visitor computes bounding boxes, renders, or serializes without touching entity class definitions."},
        ],
    },
    {
        "id": "decorator",
        "name": "Decorator",
        "category": "structural",
        "tagline": "Wrap an object to add behavior without subclassing.",
        "intent": (
            "Attach additional responsibilities to an object dynamically. Decorators provide a flexible "
            "alternative to subclassing for extending functionality."
        ),
        "participants": ["Component", "ConcreteComponent", "Decorator", "ConcreteDecorator"],
        "real_world": [
            {"context": "C++ I/O streams", "example": "std::ifstream wrapped by zlib stream wrapped by crypto stream — each layer adds one concern."},
            {"context": "Middleware stacks", "example": "Express.js / FastAPI: auth → rate-limit → logging → handler, each wrapping the next."},
            {"context": "Python decorators", "example": "@lru_cache, @staticmethod, @functools.wraps — each wraps a function to add caching or metadata."},
            {"context": "Network sockets", "example": "A raw socket decorated with TLS, then buffering, then compression — same interface throughout."},
        ],
    },
    {
        "id": "adapter",
        "name": "Adapter",
        "category": "structural",
        "tagline": "Make incompatible interfaces work together.",
        "intent": (
            "Convert the interface of a class into another interface that clients expect. "
            "Adapter lets classes work together that could not otherwise because of incompatible interfaces."
        ),
        "participants": ["Target", "Adapter", "Adaptee", "Client"],
        "real_world": [
            {"context": "C++ STL", "example": "std::stack and std::queue are Adapters over std::deque — restricting to LIFO/FIFO semantics."},
            {"context": "Hardware abstraction", "example": "A HAL adapter wraps a vendor FPGA SDK behind a uniform memory-mapped register interface."},
            {"context": "Legacy EDA integration", "example": "A Tcl API adapter wraps an older C simulation engine so modern C++ tooling can call it uniformly."},
            {"context": "Third-party SDKs", "example": "An HTTP client adapter wraps libcurl's C API behind a modern C++ RAII interface with futures."},
        ],
    },
    {
        "id": "facade",
        "name": "Facade",
        "category": "structural",
        "tagline": "One clean interface over a complex subsystem.",
        "intent": (
            "Provide a unified interface to a set of interfaces in a subsystem. "
            "Facade defines a higher-level interface that makes the subsystem easier to use."
        ),
        "participants": ["Facade", "SubsystemA", "SubsystemB", "SubsystemC"],
        "real_world": [
            {"context": "Compiler front-ends", "example": "clang::CompilerInstance is a Facade — one object drives lexer, parser, sema, codegen, and diagnostics."},
            {"context": "OpenGL initialization", "example": "GLFW/GLEW provide a Facade over 50+ platform-specific calls needed to open a window and get a GL context."},
            {"context": "OS system calls", "example": "POSIX stdio (fopen/fread/fclose) is a Facade over open/read/close/lseek — buffers hidden inside."},
            {"context": "Simulation engines", "example": "SimEngine::run_all() drives event scheduling, barrier sync, profiler, and result serialization behind one call."},
        ],
    },
]
