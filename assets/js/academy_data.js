/* Verified Academy Dataset for pure HTML/CSS/JS GitHub Pages & Vercel static deployment */
window.ACADEMY_DATA = {
  "appTitle": "Data + AI + FDE Learning Academy",
  "appSubtitle": "35-Day Career Transformation",
  "learnerProfile": {
    "experience_years": 13.5,
    "background": ".NET, Microsoft Azure, Cloud Architecture, Application Modernization, Technical Leadership",
    "target_roles": [
      "Forward Deployed Engineer",
      "AI Solution Architect",
      "Azure Data Architect",
      "Data Engineering Advisor",
      "Enterprise AI Technical Consultant",
      "Data and AI Technical Advisor"
    ],
    "default_daily_hours": 3.0,
    "total_days": 35
  },
  "tracks": [
    {
      "id": 1,
      "slug": "data-engineering",
      "name": "Data Engineering",
      "tagline": "Enterprise Lakehouse, Azure Data Platform & Microsoft Fabric Architecture",
      "description": "Master modern enterprise data engineering from dimensional modeling and medallion lakehouses to Azure Data Factory, ADLS Gen2, Databricks, Apache Spark, Microsoft Fabric, and real-time streaming ecosystems — tailored for senior .NET and Azure architects.",
      "icon": "bi-database-fill-gear",
      "color": "#0ea5e9",
      "order_index": 1
    },
    {
      "id": 2,
      "slug": "artificial-intelligence",
      "name": "Artificial Intelligence",
      "tagline": "Microsoft Foundry, Enterprise RAG, Agentic AI, MCP & Production LLMOps",
      "description": "Architect production Generative AI, Retrieval-Augmented Generation, and Multi-Agent systems using Microsoft Foundry, Azure OpenAI, Azure AI Search, Semantic Kernel, LangGraph, MCP, and enterprise LLMOps governance.",
      "icon": "bi-cpu-fill",
      "color": "#8b5cf6",
      "order_index": 2
    },
    {
      "id": 3,
      "slug": "forward-deployed-engineering",
      "name": "Forward Deployed Engineering",
      "tagline": "Customer-Facing Architecture, Rapid Prototyping & Production Enterprise Delivery",
      "description": "Transform 13.5 years of .NET, Azure, and technical leadership into elite Forward Deployed Engineering, AI Solution Architecture, and Technical Advisory mastery — turning ambiguous enterprise customer problems into working, production-hardened Data & AI systems.",
      "icon": "bi-rocket-takeoff-fill",
      "color": "#10b981",
      "order_index": 3
    }
  ],
  "modules": [
    {
      "id": 1,
      "track_id": 1,
      "slug": "de-fundamentals",
      "title": "Data Engineering Fundamentals & Enterprise Modeling",
      "subtitle": "OLTP vs OLAP, ETL vs ELT, Batch vs Streaming, Warehouses, Lakehouses, Star/Snowflake, SCD, CDC, Advanced SQL & Python",
      "order_index": 1,
      "difficulty": "Architect / Senior",
      "estimated_hours": 6.0,
      "topics": [
        "Data Engineering Architecture",
        "OLTP vs OLAP",
        "ETL vs ELT",
        "Batch vs Streaming Processing",
        "Data Warehouse, Data Lake, Lakehouse & Data Marts",
        "Structured, Semi-Structured & Unstructured Data",
        "Data Modeling: Star & Snowflake Schemas",
        "Slowly Changing Dimensions (SCD Types 1, 2, 3)",
        "Change Data Capture (CDC)",
        "Advanced SQL (Window Functions, CTEs, Query Plans)",
        "Python for Data Engineering (Pandas, NumPy, PyArrow)"
      ],
      "architect_bridge": "With 13.5 years in .NET and Azure SQL, you already understand normalized 3NF schemas, Entity Framework, indexes, and ACID transactions for OLTP workloads. Analytical Data Engineering flips that paradigm: instead of minimizing write amplification on row-stores, you optimize columnar read throughput (Parquet/Delta), denormalize into Kimball Star Schemas, track historical state with SCD Type 2, and shift from ETL (transform in-flight before load) to ELT (land raw immutable events in object storage, then transform via distributed compute).",
      "content_sections": [
        {
          "heading": "1. Analytical Paradigms: OLTP vs OLAP & ETL vs ELT",
          "body": "OLTP systems (Azure SQL, PostgreSQL) serve high-concurrency point lookups and normalized 3NF writes. OLAP platforms (Fabric Warehouse, Snowflake, Databricks SQL) optimize vectorized columnar scans over billions of rows. Modern cloud platforms favor **ELT**: extract raw payloads directly into immutable cloud object storage (ADLS Gen2 / OneLake), then execute scalable transformations using SQL or Spark compute. Use **ETL** only when PII must be masked/tokenized prior to landing or when legacy targets lack compute elasticity.",
          "bullets": [
            "Batch Processing: Scheduled micro/macro windows (hourly/daily) for SLA-tolerant reporting and ML feature backfills.",
            "Streaming Processing: Event-driven sub-second/second pipelines (Event Hubs, Kafka, Spark Structured Streaming) for fraud, telemetry, and live inventory.",
            "Data Warehouse: Schema-on-write, governed SQL, structured data. Data Lake: Schema-on-read, raw/unstructured files. Lakehouse: ACID transactions + governance directly on open lake storage (Delta/Iceberg).",
            "Data Marts: Domain-aligned analytical slices (Finance, Supply Chain) served from the Gold layer."
          ]
        },
        {
          "heading": "2. Data Formats, Modeling, SCD & Change Data Capture",
          "body": "Enterprise pipelines ingest **Structured** (RDBMS tables), **Semi-Structured** (JSON, XML, Parquet, Avro), and **Unstructured** (PDFs, call transcripts, images for AI/RAG). Dimensional modeling organizes analytical Gold layers into **Fact tables** (measurable events) and **Dimension tables** (descriptive context). **Star schemas** keep dimensions denormalized for single-hop joins in Power BI/Direct Lake; **Snowflake schemas** normalize dimensions when storage/hierarchy reuse outweighs join overhead.",
          "bullets": [
            "SCD Type 1: Overwrite attribute in place (fixes typos, loses history).",
            "SCD Type 2: Insert new versioned row with EffectiveFrom, EffectiveTo, IsCurrent (audit-grade historical accuracy).",
            "SCD Type 3: Add PreviousValue column (tracks limited one-step change).",
            "CDC (Change Data Capture): Log-based capture (Debezium, Azure SQL CDC, Fabric Mirroring) streams inserts/updates/deletes without heavy SELECT polling."
          ]
        },
        {
          "heading": "3. Advanced SQL & Python (Pandas / NumPy)",
          "body": "Senior Data Architects bridge set-based SQL mastery with vectorized Python engineering. Master `ROW_NUMBER()`, `LAG()/LEAD()`, `QUALIFY`, `MERGE` upserts, and recursive CTEs for deduplication and SCD2 computation. In Python, leverage **NumPy** vectorized arrays and **Pandas** (with PyArrow backend) for rapid profiling, schema validation, and mid-scale transforms before scaling out to PySpark.",
          "bullets": [
            "Avoid Python row-by-row `.iterrows()` loops; use vectorized NumPy expressions or `np.where` / `pd.merge_asof`.",
            "Use `MERGE INTO` idempotent upserts so pipeline retries never create duplicate fact rows."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "SCD Type 2 Deduplication & Windowed Upsert in Analytical SQL",
          "language": "sql",
          "code": "WITH ranked_cdc AS (\n    SELECT\n        customer_id,\n        tier_name,\n        region,\n        updated_at,\n        ROW_NUMBER() OVER (\n            PARTITION BY customer_id\n            ORDER BY updated_at DESC\n        ) AS rn\n    FROM bronze_crm_customers_cdc\n)\nSELECT customer_id, tier_name, region, updated_at\nFROM ranked_cdc\nWHERE rn = 1;"
        },
        {
          "title": "Vectorized Python/Pandas Profiling & Schema Guardrails",
          "language": "python",
          "code": "import numpy as np\nimport pandas as pd\n\ndef enrich_orders(df: pd.DataFrame) -> pd.DataFrame:\n    df = df.copy()\n    df['order_ts'] = pd.to_datetime(df['order_ts'], utc=True)\n    df['net_revenue'] = np.where(\n        df['discount_pct'] > 0,\n        df['gross_amount'] * (1.0 - df['discount_pct'] / 100.0),\n        df['gross_amount'],\n    )\n    return df.drop_duplicates(subset=['order_id'], keep='last')"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    OLTP[OLTP Sources & CDC] -->|Extract| Bronze[Bronze Raw Lake]\n    Stream[Events & Unstructured] -->|Stream| Bronze\n    Bronze -->|ELT Deduplicate + SCD2| Silver[Silver Conformed Lakehouse]\n    Silver -->|Star Schema Facts & Dims| Gold[Gold Data Marts]\n    Gold --> BI[Power BI / Direct Lake]\n    Gold --> AI[AI / RAG & ML Features]",
      "decision_matrix": [
        {
          "scenario": "High-concurrency transactional web API",
          "recommended": "Azure SQL / PostgreSQL (OLTP)",
          "rationale": "Row-level locking, sub-10ms point writes, 3NF integrity."
        },
        {
          "scenario": "Enterprise multi-domain analytics + AI + streaming",
          "recommended": "Lakehouse (Delta / Fabric / Databricks)",
          "rationale": "Unified ACID storage for BI SQL, Spark ML, and unstructured AI inputs."
        },
        {
          "scenario": "Strict SQL-only governed financial reporting",
          "recommended": "Cloud Data Warehouse (Fabric Warehouse / Snowflake)",
          "rationale": "Predictable T-SQL/ANSI SQL governance, zero Spark management."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which Slowly Changing Dimension strategy preserves complete historical state by inserting a new versioned row with EffectiveFrom and EffectiveTo dates?",
          "options": [
            "SCD Type 0",
            "SCD Type 1",
            "SCD Type 2",
            "SCD Type 3"
          ],
          "answer_index": 2,
          "explanation": "SCD Type 2 tracks full history by closing the previous active record and inserting a new versioned record."
        },
        {
          "question": "Why do modern cloud architectures prefer ELT over traditional ETL for analytical platforms?",
          "options": [
            "ELT eliminates the need for data governance",
            "ELT lands raw immutable data cheaply in object storage first, then leverages elastic cloud compute for transformations",
            "ETL cannot read relational databases",
            "ELT removes all schema validation"
          ],
          "answer_index": 1,
          "explanation": "ELT preserves raw replayable data in cloud storage and scales transformation on elastic SQL/Spark engines."
        },
        {
          "question": "What advantage does a Star Schema provide over a heavily normalized Snowflake Schema for BI consumption?",
          "options": [
            "Fewer join hops and faster analytical scan performance",
            "Higher write concurrency for OLTP inserts",
            "Automatic PII encryption",
            "Eliminates fact tables"
          ],
          "answer_index": 0,
          "explanation": "Denormalized dimensions in a Star Schema minimize join depth for BI engines like Power BI Direct Lake."
        }
      ],
      "related_certifications": [
        "DP-900",
        "DP-700",
        "PL-300"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.014975",
      "track_slug": "data-engineering"
    },
    {
      "id": 2,
      "track_id": 1,
      "slug": "azure-data-factory",
      "title": "Azure Data Factory & Enterprise Ingestion Orchestration",
      "subtitle": "Pipelines, IR/SHIR, Copy Activity, Mapping Data Flows, Metadata-Driven Dynamic Pipelines, CI/CD & Migration",
      "order_index": 2,
      "difficulty": "Senior / Architect",
      "estimated_hours": 5.5,
      "topics": [
        "ADF Architecture & Control Plane",
        "Pipelines, Activities, Datasets & Linked Services",
        "Integration Runtimes (Azure, Self-Hosted IR, SSIS IR)",
        "Copy Activities & Mapping Data Flows",
        "Parameters, Variables & Expressions",
        "Triggers (Schedule, Tumbling Window, Storage Events)",
        "Incremental Loading & Watermark Pattern",
        "Metadata-Driven & Dynamic Pipelines",
        "Error Handling, Retry & Pipeline Monitoring",
        "Performance Optimization (DIU, Parallel Copy, Staging)",
        "CI/CD for ADF (Git Integration & ARM Templates)",
        "On-Premises to Azure Data Migration"
      ],
      "architect_bridge": "Think of Azure Data Factory as cloud-native orchestration replacing legacy SSIS packages and brittle scheduled Windows services. As a .NET/Azure architect, map Linked Services to connection strings (backed by Key Vault + Managed Identity), Datasets to typed data contracts, Activities to workflow tasks, and Integration Runtimes to the network/compute execution boundary (with Self-Hosted IR bridging private on-premises SQL/Oracle networks securely over outbound HTTPS without opening inbound firewall ports).",
      "content_sections": [
        {
          "heading": "1. Core ADF Architecture & Integration Runtimes",
          "body": "ADF separates control-plane orchestration from data-plane execution via **Integration Runtimes (IR)**: **Azure IR** handles public/managed-VNet cloud transfers; **Self-Hosted IR (SHIR)** runs on Windows VMs/containers inside customer on-premises or private VNets to pull legacy data securely; **Azure-SSIS IR** lifts-and-shifts existing `.dtsx` packages during phased migrations.",
          "bullets": [
            "Always authenticate Linked Services with System/User-Assigned Managed Identities and Azure Key Vault.",
            "Deploy SHIR in active-active high-availability node pairs (up to 4 nodes) for enterprise resilience."
          ]
        },
        {
          "heading": "2. Metadata-Driven Dynamic Pipelines & Incremental Loading",
          "body": "Never build 200 hardcoded Copy pipelines for 200 ERP tables. Build **one metadata-driven master pipeline**: store source tables, watermark columns, target paths, and partition keys in an Azure SQL control table. Use `Lookup` + `ForEach` (with controlled batch concurrency) and dynamic dataset parameters (`@item().TableName`) to execute incremental watermark loads (`WHERE UpdatedAt > @watermark`).",
          "bullets": [
            "Triggers: Schedule (wall-clock), Tumbling Window (stateful backfills with dependency chaining), Event-based (Event Grid BlobCreated).",
            "Mapping Data Flows run on managed Spark clusters — use them for visual no-code transforms, or delegate heavy transforms to Databricks/Fabric Notebooks for lower cost and code-first Git control."
          ]
        },
        {
          "heading": "3. Performance Tuning, Error Handling & CI/CD",
          "body": "Optimize Copy Activity throughput by tuning **Data Integration Units (DIUs)**, enabling **parallel copy partitions** on large RDBMS tables, and using staged copy via Blob/ADLS for cross-cloud transfers. Implement `On Failure` and `On Completion` dependency paths for alerting via Webhooks/Logic Apps. For CI/CD, integrate ADF with GitHub/Azure DevOps (`collaboration` branch -> `adf_publish` ARM templates -> Azure DevOps release gates).",
          "bullets": [
            "Use Tumbling Window triggers with retry policies for deterministic historical backfills.",
            "Monitor pipeline runs via Azure Monitor + Log Analytics workbooks for SLA breach alerts."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "ADF Dynamic Incremental Watermark Query Expression",
          "language": "json",
          "code": "{\n  \"source\": {\n    \"type\": \"AzureSqlSource\",\n    \"sqlReaderQuery\": {\n      \"value\": \"@concat('SELECT * FROM ', item().schema_name, '.', item().table_name, ' WHERE ', item().watermark_col, ' > ''', activity('GetWatermark').output.firstRow.last_loaded, ''' AND ', item().watermark_col, ' <= ''', pipeline().TriggerTime, '''')\",\n      \"type\": \"Expression\"\n    },\n    \"partitionOption\": \"DynamicRange\",\n    \"partitionSettings\": { \"partitionColumnName\": \"@item().partition_col\" }\n  }\n}"
        }
      ],
      "mermaid_diagram": "flowchart TD\n    OnPrem[On-Premises SQL / ERP] -->|Outbound TLS 443| SHIR[Self-Hosted IR HA Pair]\n    Meta[(Metadata Control DB)] -->|Lookup Table List| Master[ADF Master Pipeline]\n    Master -->|ForEach Dynamic Params| SHIR\n    SHIR -->|Parallel Copy Parquet| ADLS[ADLS Gen2 Bronze]\n    Master -->|On Failure| Alert[Azure Monitor / Teams Webhook]",
      "decision_matrix": [
        {
          "scenario": "Copy 500 on-prem SQL tables into Azure ADLS Gen2",
          "recommended": "ADF Metadata-Driven Copy + SHIR",
          "rationale": "Zero-code parallel ingestion, secure private connectivity, watermark control table."
        },
        {
          "scenario": "Complex Spark transformations on 10TB JSON",
          "recommended": "ADF Orchestration -> Databricks Notebook Activity",
          "rationale": "Better cost control, Git-tested PySpark unit tests, and Delta Lake optimizations than Mapping Data Flows."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which Integration Runtime is required to securely copy data from an on-premises SQL Server behind a corporate firewall without opening inbound ports?",
          "options": [
            "Azure Integration Runtime",
            "Self-Hosted Integration Runtime (SHIR)",
            "Managed VNet IR only",
            "Browser Runtime"
          ],
          "answer_index": 1,
          "explanation": "SHIR initiates outbound HTTPS connections to the Azure Control Plane and executes data movement inside the customer network."
        },
        {
          "question": "Which ADF trigger type supports stateful backfill dependencies and guaranteed slice-by-slice retry semantics?",
          "options": [
            "Schedule Trigger",
            "Storage Event Trigger",
            "Tumbling Window Trigger",
            "Manual Debug Trigger"
          ],
          "answer_index": 2,
          "explanation": "Tumbling Window triggers maintain slice state, max concurrency, and dependency chains between time windows."
        }
      ],
      "related_certifications": [
        "DP-700",
        "DP-203",
        "AZ-305"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.014975",
      "track_slug": "data-engineering"
    },
    {
      "id": 3,
      "track_id": 1,
      "slug": "adls-gen2-medallion",
      "title": "Azure Data Lake Storage Gen2 & Medallion Architecture",
      "subtitle": "Hierarchical Namespace, RBAC & POSIX ACLs, Managed Identities, Partitioning, Parquet/Avro, Lifecycle & Bronze/Silver/Gold",
      "order_index": 3,
      "difficulty": "Architect",
      "estimated_hours": 4.5,
      "topics": [
        "ADLS Gen2 Storage Architecture",
        "Hierarchical Namespace (HNS) & ABFSS Protocol",
        "Containers & Directory Taxonomy",
        "Azure RBAC vs POSIX ACLs Security Model",
        "Managed Identities & Service Principals",
        "Data Partitioning Strategies",
        "File Formats: Parquet, Avro, CSV, JSON & Delta",
        "Data Lifecycle Management & Tiering",
        "Bronze, Silver & Gold Medallion Architecture",
        "Data Lake Performance Optimization"
      ],
      "architect_bridge": "If you previously used Azure Blob Storage for .NET app uploads, ADLS Gen2 enables **Hierarchical Namespace (HNS)** on top of Blob storage. Without HNS, renaming a directory requires copying and deleting every object (`O(N)`). With HNS, directory renames and atomic commits are `O(1)` metadata operations — essential for Spark/Databricks job commits, POSIX folder ACLs, and high-throughput `abfss://` analytics.",
      "content_sections": [
        {
          "heading": "1. HNS, Containers, RBAC & POSIX ACLs",
          "body": "ADLS Gen2 combines Azure Blob durability with a real directory tree. Use `abfss://<container>@<account>.dfs.core.windows.net/...` for Spark/Fabric engines. Security operates in two layers: **Azure RBAC** (coarse-grained container/account access like *Storage Blob Data Contributor*) and **POSIX ACLs** (fine-grained directory/file `rwx` permissions evaluated via Microsoft Entra security groups, requiring `x` traverse permission on parent folders).",
          "bullets": [
            "Assign RBAC and ACLs exclusively to Entra ID Security Groups or Managed Identities — never individual user accounts.",
            "Enable Soft Delete, Versioning (where compatible), and Private Endpoints for enterprise regulated workloads."
          ]
        },
        {
          "heading": "2. File Formats, Partitioning & Medallion Layers",
          "body": "Choose formats deliberately: **Parquet** (columnar, compressed, predicate pushdown — ideal for analytical reads), **Avro** (row-based with embedded schema — ideal for Kafka/Event Hubs capture), **JSON/CSV** (landing raw interoperability only — convert promptly). Organize storage into **Bronze** (immutable raw history), **Silver** (cleansed, deduplicated, conformed Delta tables), and **Gold** (business-ready Star Schema aggregates and AI feature tables).",
          "bullets": [
            "Avoid over-partitioning! Target 128 MB–1 GB files per partition; millions of tiny 10 KB files destroy metadata listing throughput.",
            "Apply Lifecycle Management policies to move stale Bronze partitions from Hot -> Cool -> Archive after 30/90/365 days."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Enterprise ADLS Gen2 Medallion Folder & Partition Convention",
          "language": "text",
          "code": "abfss://lakehouse@stenterpriseprod.dfs.core.windows.net/\n├── bronze/sap_erp/orders/ingest_date=2026-12-01/part-0001.parquet\n├── silver/core_commerce/dim_customer/          # Delta Lake + Unity Catalog\n├── silver/core_commerce/fct_orders/            # Liquid Clustered by order_date\n└── gold/executive_finance/monthly_revenue/       # Direct Lake / BI Ready"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Raw[Raw Sources] -->|Append-Only| Bronze[Bronze Layer: Raw Parquet/JSON]\n    Bronze -->|Validate + Deduplicate + PII Mask| Silver[Silver Layer: Conformed Delta]\n    Silver -->|Star Schema + KPI Aggs| Gold[Gold Layer: Business Marts]\n    Bronze -->|Lifecycle 90d| Cool[Cool / Archive Tier]",
      "decision_matrix": [
        {
          "scenario": "Need fine-grained folder permissions for different business units in one container",
          "recommended": "POSIX ACLs + Entra Security Groups",
          "rationale": "RBAC applies at container/account scope; POSIX ACLs grant per-directory rwx isolation."
        },
        {
          "scenario": "High-throughput streaming event archive",
          "recommended": "Avro or Parquet in Bronze",
          "rationale": "Avro preserves fast append & schema evolution; Parquet maximizes downstream Spark scan speed."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Why is Hierarchical Namespace (HNS) critical for big data engines like Spark on ADLS Gen2?",
          "options": [
            "It disables encryption at rest",
            "It enables atomic O(1) directory renames and POSIX ACLs",
            "It converts Parquet into CSV automatically",
            "It eliminates the need for Entra ID"
          ],
          "answer_index": 1,
          "explanation": "HNS treats directories as first-class objects so Spark commit protocols and POSIX ACLs work atomically and fast."
        }
      ],
      "related_certifications": [
        "DP-900",
        "DP-700",
        "AZ-305"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.016978",
      "track_slug": "data-engineering"
    },
    {
      "id": 4,
      "track_id": 1,
      "slug": "databricks-spark",
      "title": "Azure Databricks, Apache Spark & Delta Lake",
      "subtitle": "Control/Data Plane, Spark Execution, PySpark & Spark SQL, Delta Lake ACID, Unity Catalog, Structured Streaming & Tuning",
      "order_index": 4,
      "difficulty": "Senior / Architect",
      "estimated_hours": 6.5,
      "topics": [
        "Databricks Control Plane vs Data Plane Architecture",
        "Apache Spark Architecture (Driver, Executors, DAG, Catalyst)",
        "PySpark & Spark SQL DataFrames",
        "Transformations (Narrow vs Wide) & Lazy Actions",
        "Delta Lake Internals (_delta_log, ACID, Time Travel)",
        "Delta Tables, Liquid Clustering & OPTIMIZE/VACUUM",
        "Unity Catalog (3-Level Namespace, Governance, Lineage)",
        "Databricks Workflows & Delta Live Tables",
        "Spark Structured Streaming & Watermarking",
        "Performance Tuning (AQE, Skew, Broadcast Joins)",
        "Databricks SQL & Serverless Warehouses"
      ],
      "architect_bridge": "If you know LINQ's deferred `IQueryable<T>` execution in .NET, you already grasp Spark's **lazy evaluation**! Transformations (`filter`, `select`, `withColumn`) build an immutable logical DAG optimized by the Catalyst Optimizer; nothing executes until an Action (`count`, `write`, `collect`) triggers stage scheduling across distributed Worker Executors. **Delta Lake** adds an ACID transaction log (`_delta_log` JSON commits) directly over Parquet files in your customer's Azure storage.",
      "content_sections": [
        {
          "heading": "1. Databricks & Spark Distributed Architecture",
          "body": "Azure Databricks separates the **Control Plane** (Microsoft/Databricks-managed web UI, notebooks, Workflows, Unity Catalog metastore) from the **Data Plane** (compute clusters & VNet inside your Azure subscription reading your ADLS Gen2 directly). Inside Spark, the **Driver** plans narrow transformations (map/filter — zero network shuffle) and wide transformations (`groupBy`, `join` — stage boundary requiring shuffle).",
          "bullets": [
            "Adaptive Query Execution (AQE) dynamically coalesces shuffle partitions and switches skewed joins at runtime.",
            "Use Broadcast Hash Joins (`F.broadcast(small_df)`) when joining large fact tables with dimensions < 100 MB to avoid expensive shuffles."
          ]
        },
        {
          "heading": "2. Delta Lake, Unity Catalog & Structured Streaming",
          "body": "**Delta Lake** brings ACID transactions, schema enforcement/evolution, `MERGE INTO` upserts, and **Time Travel** (`VERSION AS OF`) to Parquet lakes. **Unity Catalog** unifies governance across workspaces using a 3-level namespace (`catalog.schema.table`), column masking, row filters, and automated lineage. **Structured Streaming** treats a live stream as an unbounded Delta table using **Auto Loader (`cloudFiles`)** and event-time **watermarks**.",
          "bullets": [
            "Replace legacy Hive partitioning + Z-ORDER with **Liquid Clustering (`CLUSTER BY`)** on modern Delta tables for automatic skew-free layout.",
            "Run `VACUUM` thoughtfully (default 7-day retention) so Time Travel and concurrent readers never fail."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "PySpark Auto Loader + Delta MERGE Upsert with Broadcast Join",
          "language": "python",
          "code": "from pyspark.sql import functions as F\nfrom delta.tables import DeltaTable\n\nraw_df = (\n    spark.readStream.format('cloudFiles')\n    .option('cloudFiles.format', 'json')\n    .option('cloudFiles.schemaLocation', 'abfss://bronze@st.dfs.core.windows.net/_schemas/orders')\n    .load('abfss://bronze@st.dfs.core.windows.net/orders/')\n)\n\ndef upsert_silver(microbatch_df, batch_id: int):\n    deduped = microbatch_df.dropDuplicates(['order_id'])\n    target = DeltaTable.forName(spark, 'prod_catalog.silver.fct_orders')\n    (target.alias('t').merge(deduped.alias('s'), 't.order_id = s.order_id')\n     .whenMatchedUpdateAll()\n     .whenNotMatchedInsertAll()\n     .execute())"
        }
      ],
      "mermaid_diagram": "flowchart TD\n    CP[Databricks Control Plane: UI, Workflows, Unity Catalog] -->|Orchestrates| DP[Customer VNet Data Plane]\n    DP --> Driver[Spark Driver: Catalyst & DAG]\n    Driver -->|Narrow & Wide Stages| Exec[Spark Executors]\n    Exec -->|ACID _delta_log + Parquet| ADLS[(ADLS Gen2 Delta Tables)]\n    ADLS --> DBSQL[Databricks SQL Serverless]",
      "decision_matrix": [
        {
          "scenario": "Multi-cloud data & AI engineering with heavy PySpark/ML + custom libraries",
          "recommended": "Azure Databricks + Unity Catalog",
          "rationale": "Best-in-class Spark performance (Photon), MLflow, Mosaic AI, and open Delta/Iceberg interoperability."
        },
        {
          "scenario": "Joining 2B-row Fact table with 50k-row Dimension table",
          "recommended": "Broadcast Hash Join + Liquid Clustering",
          "rationale": "Eliminates network shuffle of the 2B-row fact table across cluster executors."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which Delta Lake file tracks ACID transactions, table versions, and file-level statistics?",
          "options": [
            "_metadata.csv",
            "_delta_log JSON commit files",
            "hive-site.xml",
            "spark.lock"
          ],
          "answer_index": 1,
          "explanation": "The _delta_log directory stores sequential JSON commit logs and Parquet checkpoints guaranteeing ACID isolation."
        },
        {
          "question": "What does Spark's Adaptive Query Execution (AQE) optimize at runtime?",
          "options": [
            "Converts Python into C# binaries",
            "Coalesces shuffle partitions, switches join strategies, and mitigates data skew dynamically",
            "Replaces Unity Catalog permissions",
            "Disables lazy evaluation"
          ],
          "answer_index": 1,
          "explanation": "AQE uses runtime stage statistics to re-optimize shuffle partitions, join types, and skewed joins mid-query."
        }
      ],
      "related_certifications": [
        "Databricks Data Engineer Associate",
        "Databricks Data Engineer Professional",
        "DP-700"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.016978",
      "track_slug": "data-engineering"
    },
    {
      "id": 5,
      "track_id": 1,
      "slug": "microsoft-fabric",
      "title": "Microsoft Fabric, OneLake & Real-Time Intelligence",
      "subtitle": "Unified SaaS Architecture, OneLake, Shortcuts, Fabric Lakehouse & Warehouse, Direct Lake, Governance & Fabric vs Databricks/ADF",
      "order_index": 5,
      "difficulty": "Architect",
      "estimated_hours": 6.0,
      "topics": [
        "Microsoft Fabric Unified SaaS Architecture",
        "OneLake: One Copy for the Entire Enterprise",
        "Fabric Data Factory & Mirroring",
        "Fabric Lakehouse vs Fabric Warehouse",
        "Fabric Notebooks & Spark Pools",
        "OneLake Shortcuts (ADLS Gen2, AWS S3, GCS, Dataverse)",
        "Real-Time Intelligence (Eventstreams & KQL Databases)",
        "Power BI Integration & Direct Lake Mode",
        "Fabric Data Governance & Deployment Pipelines",
        "Fabric vs Azure Data Factory",
        "Fabric vs Azure Databricks",
        "Enterprise Fabric Capacity (F-SKU) Architecture"
      ],
      "architect_bridge": "Historically on Azure you had to stitch together ADF + ADLS Gen2 + Azure Synapse + Power BI Premium with separate billing, VNet wiring, and duplicated copies of data. **Microsoft Fabric** unifies all of those workloads into one SaaS platform on **F-SKU capacity** backed by **OneLake** (built on ADLS Gen2 + Delta Parquet). For Power BI, **Direct Lake** reads Delta Parquet columns directly from OneLake into VertiPaq memory — combining Import-mode speed with DirectQuery freshness without scheduled dataset duplication!",
      "content_sections": [
        {
          "heading": "1. OneLake, Shortcuts & Zero-Copy Architecture",
          "body": "**OneLake** provides one tenant-wide logical data lake using open Delta-Parquet format. **Shortcuts** create zero-copy virtual pointers to existing ADLS Gen2 containers, AWS S3 buckets, Google Cloud Storage, or Dataverse without moving bytes or paying duplicate storage.",
          "bullets": [
            "Fabric Lakehouse: Spark + Delta tables + T-SQL SQL Analytics Endpoint (read-only SQL over Spark-written tables).",
            "Fabric Warehouse: Full transactional multi-table T-SQL engine (INSERT/UPDATE/DELETE/stored procs) writing open Delta files to OneLake."
          ]
        },
        {
          "heading": "2. Real-Time Intelligence, Direct Lake & Enterprise Comparisons",
          "body": "**Real-Time Intelligence** ingests streaming telemetry via **Eventstreams** into **Eventhouse / KQL Databases** for sub-second log and IoT analytics. When advising enterprise customers, clearly compare **Fabric vs ADF** (Fabric Data Factory runs inside unified SaaS capacity; standalone Azure Data Factory remains strong for Azure PaaS VNet/SHIR-heavy ingestion) and **Fabric vs Databricks** (choose **Fabric** for Microsoft-centric BI/SQL/SaaS consolidation; choose **Databricks** for multi-cloud, heavy custom ML/AI engineering, and fine-grained compute isolation — or combine both via **OneLake Shortcuts**!).",
          "bullets": [
            "Note on Synapse: Microsoft Fabric is the strategic successor to Azure Synapse Analytics dedicated/serverless SQL and Synapse Spark.",
            "Use Fabric Deployment Pipelines (Dev -> Test -> Prod) + Git integration for enterprise DataOps."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "KQL Query in Fabric Eventhouse for Real-Time Anomaly Detection",
          "language": "sql",
          "code": "TelemetryEvents\n| where Timestamp > ago(15m)\n| summarize avg_latency = avg(LatencyMs), p95 = percentile(LatencyMs, 95) by ServiceName, bin(Timestamp, 1m)\n| where p95 > 450\n| order by Timestamp desc"
        }
      ],
      "mermaid_diagram": "flowchart TB\n    subgraph OneLake[OneLake: Single Delta-Parquet Copy]\n        Shortcuts[Shortcuts: ADLS Gen2 / S3 / Dataverse]\n        LH[Fabric Lakehouse]\n        WH[Fabric Warehouse T-SQL]\n        KQL[Eventhouse KQL DB]\n    end\n    FDF[Fabric Data Factory / Mirroring] --> OneLake\n    ES[Eventstreams] --> KQL\n    OneLake -->|Direct Lake Zero-Copy| PBI[Power BI Semantic Models]\n    OneLake --> Purview[Microsoft Purview Governance]",
      "decision_matrix": [
        {
          "scenario": "Microsoft-first enterprise consolidating Synapse, ADF, and Power BI",
          "recommended": "Microsoft Fabric (DP-700 / DP-600)",
          "rationale": "Single F-SKU capacity, Direct Lake Power BI speed, OneLake zero-copy governance."
        },
        {
          "scenario": "Already invested in Databricks Unity Catalog + need Power BI speed",
          "recommended": "Databricks Silver/Gold + OneLake Shortcuts -> Fabric Direct Lake",
          "rationale": "Zero data movement: Databricks writes Delta on ADLS Gen2; Fabric Shortcuts expose it instantly to Power BI."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "How does Power BI Direct Lake mode achieve Import-like performance without scheduled dataset imports?",
          "options": [
            "By caching CSV files in the browser",
            "By loading Delta-Parquet column segments directly from OneLake into Power BI VertiPaq memory on demand",
            "By translating DAX into MapReduce",
            "By replicating tables into Azure SQL DB"
          ],
          "answer_index": 1,
          "explanation": "Direct Lake natively mounts Delta-Parquet files from OneLake into the VertiPaq in-memory engine."
        },
        {
          "question": "Which Fabric feature lets you query existing AWS S3 or ADLS Gen2 Delta tables without copying the underlying files?",
          "options": [
            "Tumbling Windows",
            "OneLake Shortcuts",
            "Linked Services",
            "PolyBase"
          ],
          "answer_index": 1,
          "explanation": "OneLake Shortcuts create virtual references to external cloud storage locations with zero data duplication."
        }
      ],
      "related_certifications": [
        "DP-700",
        "DP-600",
        "PL-300"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.016978",
      "track_slug": "data-engineering"
    },
    {
      "id": 6,
      "track_id": 1,
      "slug": "modern-data-ecosystem",
      "title": "Modern Data Ecosystem, Governance & Architecture Selection",
      "subtitle": "Snowflake, Kafka, Airflow, Iceberg, dbt, Event Hubs, Synapse, Purview, Data Quality, DataOps & Enterprise Selection",
      "order_index": 6,
      "difficulty": "Architect / Advisor",
      "estimated_hours": 6.0,
      "topics": [
        "Azure Synapse Analytics (Legacy vs Modern Positioning)",
        "Azure SQL Database in Data Architectures",
        "Snowflake Data Cloud",
        "Apache Kafka & Azure Event Hubs",
        "Apache Airflow Orchestration",
        "Apache Iceberg Open Table Format",
        "dbt (Data Build Tool) Analytics Engineering",
        "Microsoft Purview Governance, Catalog & Lineage",
        "Data Quality, Observability & DataOps",
        "Enterprise Architecture Design Patterns & Cost Optimization"
      ],
      "architect_bridge": "As a Data Engineering Advisor or Solutions Architect, customers won't always be pure-Microsoft. You will walk into enterprises running Snowflake on Azure, Kafka on AKS, Airflow for multi-cloud DAGs, and dbt Core in GitHub Actions. Your superpower is knowing **when to recommend** each tool, how **Iceberg vs Delta** converge (via Delta UniForm / Iceberg REST catalog), and how **Microsoft Purview** governs the entire estate.",
      "content_sections": [
        {
          "heading": "1. Cross-Platform Data Engineering Technologies",
          "body": "Understand each specialized platform's sweet spot: **Snowflake** excels at low-ops multi-cloud SQL warehousing, dynamic tables, and cross-org data sharing. **dbt** brings software engineering rigor (modular SQL `ref()`, schema tests, docs, CI/CD) to the T in ELT. **Apache Airflow** orchestrates heterogeneous Python/cloud DAGs across vendors. **Apache Kafka** (and **Azure Event Hubs** with its Kafka-compatible endpoint) backbone durable event streaming. **Apache Iceberg** rivals Delta Lake as the vendor-neutral open table format across Snowflake, Trino, AWS, and Databricks.",
          "bullets": [
            "Azure Synapse Analytics: Maintain existing deployments, but advise Microsoft Fabric for new greenfield Microsoft-native analytics initiatives.",
            "Azure SQL Database: Use as operational OLTP store, metadata control DB for ADF, or low-latency serving store for <4TB transactional lookups."
          ]
        },
        {
          "heading": "2. Governance, Data Quality, DataOps & Cost Optimization",
          "body": "**Microsoft Purview** delivers unified data cataloging, automated PII classification, cross-system lineage (ADF -> ADLS -> Databricks -> Power BI), and data estate health scoring. Pair Purview with **Data Quality** contracts (Great Expectations, dbt tests, Soda) and **DataOps** (automated CI/CD, ephemeral dev environments, cluster auto-termination, spot workers, and query-warehouse auto-suspend) to cut cloud waste by 30-50%.",
          "bullets": [
            "Implement Data Contracts between upstream .NET API producers and downstream Data Engineering consumers to stop silent breaking schema changes."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "dbt Incremental Model with Data Quality Schema Tests",
          "language": "sql",
          "code": "{{ config(materialized='incremental', unique_key='event_id', incremental_strategy='merge') }}\n\nSELECT\n    event_id,\n    customer_id,\n    event_ts,\n    revenue_usd\nFROM {{ source('silver', 'clean_events') }}\n{% if is_incremental() %}\nWHERE event_ts >= (SELECT MAX(event_ts) FROM {{ this }})\n{% endif %}"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Events[Kafka / Azure Event Hubs] -->|Stream| Lake[(Delta / Iceberg Lakehouse)]\n    Airflow[Apache Airflow DAGs] -->|Orchestrate| dbt[dbt Core Transforms]\n    dbt --> Snowflake[Snowflake / Fabric Warehouse]\n    Purview[Microsoft Purview] -.->|Lineage & Governance| Lake\n    Purview -.->|Lineage & Governance| Snowflake",
      "decision_matrix": [
        {
          "scenario": "Multi-cloud SQL analytics + zero cluster ops + data sharing",
          "recommended": "Snowflake + dbt + Airflow",
          "rationale": "Decoupled compute warehouses scale independently across AWS/Azure/GCP with SQL-first governance."
        },
        {
          "scenario": "Managed Kafka-compatible ingestion on Azure without managing Zookeeper/KRaft",
          "recommended": "Azure Event Hubs (Kafka endpoint)",
          "rationale": "Drop-in Kafka protocol support with native Azure RBAC, Private Link, and Capture to ADLS."
        },
        {
          "scenario": "Enterprise data catalog, lineage, and compliance across hybrid Azure & multi-cloud",
          "recommended": "Microsoft Purview",
          "rationale": "Automated scanning, sensitivity labeling, and end-to-end lineage across SQL, ADF, Fabric, and Databricks."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which tool brings modular SQL dependencies, automated schema tests, and documentation specifically to the Transform (T) layer inside warehouses and lakehouses?",
          "options": [
            "Apache Kafka",
            "dbt (Data Build Tool)",
            "Self-Hosted IR",
            "Azure Key Vault"
          ],
          "answer_index": 1,
          "explanation": "dbt compiles modular Jinja-SQL models and executes automated data quality assertions directly inside the target warehouse/lakehouse."
        },
        {
          "question": "Which Azure service provides a managed Kafka-compatible event streaming endpoint with zero broker cluster management?",
          "options": [
            "Azure Data Factory",
            "Azure Event Hubs",
            "Azure SQL Database",
            "Azure Synapse Serverless"
          ],
          "answer_index": 1,
          "explanation": "Azure Event Hubs exposes a Kafka protocol surface natively while remaining fully PaaS."
        }
      ],
      "related_certifications": [
        "DP-700",
        "AZ-305",
        "Databricks Data Engineer Associate"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.017982",
      "track_slug": "data-engineering"
    },
    {
      "id": 7,
      "track_id": 2,
      "slug": "ai-ml-fundamentals",
      "title": "AI, Machine Learning, LLMs & Prompt Engineering",
      "subtitle": "AI/ML/DL/NLP, Supervised vs Unsupervised, Transformers, Tokens, Context Windows, Embeddings, Inference & Evaluation",
      "order_index": 1,
      "difficulty": "Architect / Senior",
      "estimated_hours": 5.0,
      "topics": [
        "Artificial Intelligence, ML, Deep Learning & NLP",
        "Supervised vs Unsupervised Learning",
        "Generative AI & Large Language Models (LLMs)",
        "Transformer Architecture & Self-Attention",
        "Tokens, Context Windows & KV Cache",
        "Embeddings & Vector Similarity",
        "Model Inference (TTFT, TPOT, Streaming, Temperature)",
        "Model Evaluation (Benchmarks, LLM-as-a-Judge)",
        "Advanced Prompt Engineering (System, Few-Shot, CoT, Structured)"
      ],
      "architect_bridge": "As a senior .NET/Azure architect, treat LLMs as **probabilistic reasoning engines** behind deterministic software guardrails. Instead of `if/else` business rules for unstructured text, you design context pipelines: **tokens** determine latency and cost, **embeddings** map semantic meaning into dense floating-point vectors (`1536` or `3072` dims), and **structured outputs** enforce strict JSON schemas so downstream C#/Python microservices remain deterministic.",
      "content_sections": [
        {
          "heading": "1. AI Taxonomy & Transformer Foundations",
          "body": "**Artificial Intelligence** encompasses rule-based and learned systems; **Machine Learning** learns patterns from data (**Supervised**: classification/regression on labeled sets like churn prediction; **Unsupervised**: clustering/anomaly detection). **Deep Learning** stacks multi-layer neural networks; **NLP** and **Generative AI** are powered by **Transformers**, which use self-attention to weigh relationships across all tokens in a **context window** simultaneously.",
          "bullets": [
            "Tokens (~4 chars / 0.75 words in English): Input + output tokens govern both API billing and quadratic/KV-cache memory latency.",
            "Embeddings: Dense vector representations where cosine similarity or dot product quantifies semantic closeness regardless of exact keywords."
          ]
        },
        {
          "heading": "2. Inference Dynamics, Evaluation & Prompt Engineering",
          "body": "Architects measure **Time to First Token (TTFT)** for perceived UI responsiveness (improved via streaming SSE) and **Tokens Per Second (TPS)** for throughput. Evaluate models rigorously before production using golden datasets, exact-match/tool-call accuracy, and **LLM-as-a-Judge** rubrics rather than 'vibes'.",
          "bullets": [
            "Prompt Engineering Stack: Role/System Prompt -> Grounding Context -> Few-Shot Examples -> Explicit Output Schema -> Delimiters against untrusted input.",
            "Use reasoning models (o-series) for multi-step planning/coding; use fast frontier/SLM models (GPT-4o-mini, Phi-4) for high-volume extraction/routing."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Cosine Similarity Search with NumPy Embeddings",
          "language": "python",
          "code": "import numpy as np\n\ndef cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:\n    denom = np.linalg.norm(a) * np.linalg.norm(b)\n    return float(np.dot(a, b) / denom) if denom else 0.0\n\nquery_vec = np.array([0.82, 0.14, 0.55])\ndoc_vec = np.array([0.79, 0.18, 0.58])\nprint(f'Semantic similarity: {cosine_similarity(query_vec, doc_vec):.4f}')"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Input[User Query + System Prompt] --> Tok[Tokenizer]\n    Tok --> Attn[Transformer Self-Attention Layers]\n    Attn --> Inference[Autoregressive Token Streaming]\n    Inference --> Eval[Automated Eval & Guardrails]",
      "decision_matrix": [
        {
          "scenario": "Predict numeric house price or customer churn from tabular history",
          "recommended": "Classical Supervised ML (XGBoost / LightGBM)",
          "rationale": "Orders of magnitude cheaper, faster, and more accurate on structured tabular data than an LLM."
        },
        {
          "scenario": "Extract structured invoice fields, summarize contracts, or synthesize answers",
          "recommended": "Generative AI / LLM + Structured JSON Output",
          "rationale": "Excels at unstructured language understanding without training task-specific NLP models."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which metric best captures how quickly a user sees the beginning of a streamed LLM response?",
          "options": [
            "Perplexity",
            "Time to First Token (TTFT)",
            "Cosine Distance",
            "Batch Epoch Time"
          ],
          "answer_index": 1,
          "explanation": "TTFT measures latency from request submission until the first output token is emitted."
        }
      ],
      "related_certifications": [
        "AI-901",
        "AI-103",
        "Databricks Generative AI Engineer Associate"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.017982",
      "track_slug": "artificial-intelligence"
    },
    {
      "id": 8,
      "track_id": 2,
      "slug": "microsoft-foundry-azure-ai",
      "title": "Microsoft Foundry & Azure AI Platform",
      "subtitle": "Microsoft Foundry Architecture, Model Catalog, Deployments, Azure OpenAI, Document Intelligence, AI Search, Content Safety & Observability",
      "order_index": 2,
      "difficulty": "Architect",
      "estimated_hours": 5.5,
      "topics": [
        "Microsoft Foundry Architecture (vs Legacy Azure AI Studio / Azure AI Foundry)",
        "Foundry Models & Model Catalog",
        "Model Deployment Options (Standard, Global Standard, PTU)",
        "Azure OpenAI Service",
        "Foundry Tools (Document Intelligence, Speech, Language)",
        "Azure AI Search",
        "Azure AI Content Safety & Guardrails",
        "Model Selection & Benchmarking",
        "Model Evaluation & Tracing",
        "Enterprise AI Application Integration & Observability"
      ],
      "architect_bridge": "**Important Microsoft Terminology Update:** Microsoft initially launched **Azure AI Studio**, evolved it to **Azure AI Foundry**, and now unifies the enterprise AI platform under **Microsoft Foundry**. Under this umbrella, **Foundry Models** houses Azure OpenAI plus partner models (Meta Llama, DeepSeek, Mistral, Cohere, Phi); **Foundry Tools** encompasses former *Azure Cognitive Services / Azure AI Services* (Document Intelligence, formerly *Form Recognizer*; Speech; Language); and **Foundry Control Plane** governs safety, evaluations, and agent observability.",
      "content_sections": [
        {
          "heading": "1. Microsoft Foundry Architecture & Model Deployments",
          "body": "**Microsoft Foundry** gives enterprises one unified hub/project workspace with Entra ID RBAC, Private Endpoints, Key Vault integration, and OpenTelemetry tracing. From the **Model Catalog**, you deploy **Azure OpenAI** (`gpt-4o`, `o3-mini`, `text-embedding-3-large`) or open-weights models as serverless APIs or managed compute. Choose **Global Standard** for elastic pay-per-token burst, **Data Zone Standard** for regional compliance (EU/US), or **Provisioned Throughput Units (PTUs)** for guaranteed enterprise latency SLAs.",
          "bullets": [
            "Legacy Name Mapping: Azure Cognitive Services -> Azure AI Services -> Foundry Tools.",
            "Legacy Name Mapping: Form Recognizer -> Azure AI Document Intelligence (part of Foundry Tools).",
            "Legacy Name Mapping: Azure Cognitive Search -> Azure AI Search."
          ]
        },
        {
          "heading": "2. Foundry Tools, AI Search, Content Safety & Observability",
          "body": "Enterprise apps rarely call an LLM alone. **Document Intelligence** parses complex multi-column PDFs, tables, and handwriting into Markdown; **Azure AI Search** indexes chunks with vector + BM25 + semantic ranker; **Content Safety** screens prompts and completions across Hate, Self-Harm, Sexual, Violence, and **Prompt Shields** (jailbreak/indirect injection); and **Foundry Observability** tracks token usage, groundedness, and latency.",
          "bullets": [
            "Authenticate from Python or .NET using `DefaultAzureCredential` (Managed Identity) — never hardcode API keys in production."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Microsoft Foundry / Azure OpenAI Client with Entra ID Managed Identity",
          "language": "python",
          "code": "from azure.identity import DefaultAzureCredential, get_bearer_token_provider\nfrom openai import AzureOpenAI\n\ntoken_provider = get_bearer_token_provider(\n    DefaultAzureCredential(), 'https://cognitiveservices.azure.com/.default'\n)\nclient = AzureOpenAI(\n    azure_endpoint='https://my-foundry-resource.openai.azure.com/',\n    azure_ad_token_provider=token_provider,\n    api_version='2024-10-21',\n)\n# Use deployment name configured in Microsoft Foundry\nresp = client.chat.completions.create(\n    model='gpt-4o-enterprise',\n    messages=[{'role': 'system', 'content': 'Be concise.'}, {'role': 'user', 'content': 'Summarize SLA.'}],\n)"
        }
      ],
      "mermaid_diagram": "flowchart TB\n    App[Enterprise .NET / FastAPI App] -->|Entra ID Token| Safety[Azure AI Content Safety + Prompt Shields]\n    Safety --> Foundry[Microsoft Foundry Project]\n    Foundry --> Models[Foundry Models: Azure OpenAI / Llama / Phi]\n    Foundry --> Tools[Foundry Tools: Document Intelligence / Speech]\n    Foundry --> Search[Azure AI Search Hybrid Vector Index]\n    Foundry --> Obs[Foundry Observability & Eval Tracing]",
      "decision_matrix": [
        {
          "scenario": "Unpredictable pilot traffic, low monthly volume",
          "recommended": "Global Standard / Data Zone Standard (Pay-per-token)",
          "rationale": "Zero fixed commitment; pay only for prompt and completion tokens consumed."
        },
        {
          "scenario": "Mission-critical 24/7 customer support bot needing strict P95 latency",
          "recommended": "Provisioned Throughput Units (PTUs) + Standard Spillover",
          "rationale": "Reserved model capacity eliminates noisy-neighbor 429 throttling during peak hours."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which current Microsoft product name unifies Azure AI Studio and Azure AI Foundry for building, evaluating, and governing enterprise AI apps and agents?",
          "options": [
            "Azure Cognitive Hub",
            "Microsoft Foundry",
            "Azure ML Classic",
            "Bing Enterprise Studio"
          ],
          "answer_index": 1,
          "explanation": "Microsoft Foundry is the current unified product name succeeding Azure AI Studio and Azure AI Foundry."
        },
        {
          "question": "Which deployment tier guarantees reserved token throughput and predictable latency for high-volume enterprise workloads?",
          "options": [
            "Free Tier",
            "Provisioned Throughput Units (PTUs)",
            "Local Browser Cache",
            "Batch Only"
          ],
          "answer_index": 1,
          "explanation": "PTUs allocate dedicated processing capacity to ensure consistent latency and throughput."
        }
      ],
      "related_certifications": [
        "AI-901",
        "AI-103",
        "AI-200"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.017982",
      "track_slug": "artificial-intelligence"
    },
    {
      "id": 9,
      "track_id": 2,
      "slug": "enterprise-rag",
      "title": "Enterprise Retrieval-Augmented Generation (RAG)",
      "subtitle": "Ingestion, Chunking, Embeddings, Vector DBs, Hybrid Search, Reranking, Grounding, Citations, GraphRAG, Permission-Aware RAG & Evaluation",
      "order_index": 3,
      "difficulty": "Architect",
      "estimated_hours": 6.5,
      "topics": [
        "RAG Architecture & Data Pipeline",
        "Document Ingestion & Layout-Aware Extraction",
        "Document Chunking Strategies",
        "Embedding Generation & Vector Databases",
        "Semantic Search vs Hybrid Search (BM25 + Vector + RRF)",
        "Semantic Reranking (Cross-Encoders)",
        "Grounding & Verifiable Citation Generation",
        "Advanced RAG (Query Rewriting, HyDE, Parent-Child)",
        "GraphRAG for Global Thematic Synthesis",
        "Permission-Aware RAG (Document-Level ACL Trimming)",
        "RAG Evaluation (RAGAS: Faithfulness, Context Recall, Relevance)",
        "Hallucination Mitigation & Enterprise Knowledge Assistants"
      ],
      "architect_bridge": "A naive demo RAG chunks a PDF into 500 characters and calls cosine similarity — and fails miserably in enterprise production on part numbers (`SKU-9941-B`), multi-page financial tables, and confidential HR permissions. Enterprise RAG is a **data engineering + search problem** first: layout-aware Document Intelligence parsing, **Hybrid Search** (BM25 keyword + Vector semantic merged via Reciprocal Rank Fusion), **Semantic Reranking**, **Microsoft Entra ACL security trimming**, and automated **RAGAS evaluation**.",
      "content_sections": [
        {
          "heading": "1. Ingestion, Chunking & Hybrid Search with Reranking",
          "body": "Convert PDFs/Office docs to structured Markdown preserving headers and tables before chunking. Use **structure-aware / semantic chunking** (e.g., 400–800 tokens with 10–15% overlap, keeping table rows intact). Store vectors in **Azure AI Search**, **pgvector**, or **Qdrant**. Execute **Hybrid Search** combining dense vector similarity with BM25 lexical matching via **Reciprocal Rank Fusion (RRF)**, then pass top-50 candidates through a **Semantic Reranker** cross-encoder to select the best top-5 chunks for the LLM context.",
          "bullets": [
            "Grounding & Citations: Instruct the model to answer *only* from retrieved `[doc_id]` chunks and emit inline citations; verify quotes programmatically.",
            "Hallucination Mitigation: Explicitly instruct 'If the answer is not in the retrieved sources, state that you do not know' + run groundedness evals."
          ]
        },
        {
          "heading": "2. GraphRAG, Permission-Aware RAG & Evaluation",
          "body": "Standard vector RAG struggles on global corpus questions ('What are the top 5 systemic risks across 10,000 audit reports?'). **GraphRAG** extracts entities, relationships, and community summaries into a knowledge graph for multi-hop reasoning. For enterprise security, **Permission-Aware RAG** indexes Entra ID group SIDs on every chunk and applies an `OData security filter` *before* vector/hybrid retrieval so unauthorized users never see leaks.",
          "bullets": [
            "Evaluate continuously on 4 RAG triad metrics: Context Precision, Context Recall, Faithfulness (Groundedness), and Answer Relevance."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Reciprocal Rank Fusion (RRF) for Hybrid BM25 + Vector Search",
          "language": "python",
          "code": "def reciprocal_rank_fusion(bm25_ids: list[str], vector_ids: list[str], k: int = 60) -> list[tuple[str, float]]:\n    scores: dict[str, float] = {}\n    for rank, doc_id in enumerate(bm25_ids, start=1):\n        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)\n    for rank, doc_id in enumerate(vector_ids, start=1):\n        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)\n    return sorted(scores.items(), key=lambda x: x[1], reverse=True)"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Docs[Enterprise Docs + ACLs] -->|Doc Intelligence| Chunk[Layout-Aware Chunking]\n    Chunk -->|Embeddings + BM25| Index[(Azure AI Search / Vector DB)]\n    User[User + Entra Groups] -->|Query Rewrite| Search[Hybrid Search + ACL Filter]\n    Index --> Search --> Rerank[Semantic Reranker Top-5]\n    Rerank -->|Grounded Prompt| LLM[Foundry LLM + Citations]\n    LLM --> Eval[RAGAS Faithfulness Check]",
      "decision_matrix": [
        {
          "scenario": "Exact SKU/error-code lookups + natural language policy questions",
          "recommended": "Hybrid Search (BM25 + Vector + RRF) + Semantic Reranker",
          "rationale": "Pure vector search misses exact alphanumeric codes; BM25 + Vector captures both precision and semantics."
        },
        {
          "scenario": "Cross-document thematic synthesis across thousands of reports",
          "recommended": "GraphRAG (Entity Graph + Community Summaries)",
          "rationale": "Hierarchical community summaries answer global dataset questions that top-k chunk retrieval misses."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Why should enterprise RAG systems apply Entra ID ACL filters inside the vector/search query rather than filtering after the LLM generates an answer?",
          "options": [
            "To make embeddings larger",
            "To prevent unauthorized documents from ever entering the LLM context window and leaking sensitive information",
            "To bypass hybrid search",
            "To disable citations"
          ],
          "answer_index": 1,
          "explanation": "Pre-retrieval security trimming guarantees unauthorized chunks cannot influence or leak through model responses."
        }
      ],
      "related_certifications": [
        "AI-103",
        "AI-901",
        "Databricks Generative AI Engineer Associate"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.017982",
      "track_slug": "artificial-intelligence"
    },
    {
      "id": 10,
      "track_id": 2,
      "slug": "agentic-ai-mcp",
      "title": "Agentic AI, Multi-Agent Systems & Model Context Protocol (MCP)",
      "subtitle": "Agent Architecture, Tool/Function Calling, Structured Outputs, Memory, Orchestration, HITL, MCP, A2A, Semantic Kernel, LangGraph & OpenAI Agents SDK",
      "order_index": 4,
      "difficulty": "Architect / Senior",
      "estimated_hours": 6.5,
      "topics": [
        "AI Agents & ReAct / Plan-Execute Loops",
        "Tool Calling & Function Calling",
        "Structured Outputs (Pydantic / JSON Schema)",
        "Agent Memory (Working, Episodic, Semantic)",
        "Agent Orchestration & Routing",
        "Multi-Agent Systems (Supervisor, Handoff, Swarm)",
        "Human-in-the-Loop (HITL) Approval Gates",
        "Model Context Protocol (MCP): Servers, Tools, Resources",
        "Agent-to-Agent (A2A) Communication",
        "Microsoft Frameworks: Foundry Agent Service & Semantic Kernel",
        "LangChain, LangGraph & OpenAI Agents SDK",
        "Enterprise AI Agent Integration"
      ],
      "architect_bridge": "An **AI Agent** is an LLM running inside a controlled execution loop (`Observe -> Reason -> Act with Tools -> Verify`). For a .NET/Azure veteran, think of **Model Context Protocol (MCP)** as the 'USB-C / OpenAPI standard for AI tools': instead of writing bespoke glue code for every agent framework, you expose enterprise SQL, Jira, or Fabric tools once as an **MCP Server**, and any MCP client (Foundry Agent Service, Semantic Kernel, LangGraph, OpenAI Agents SDK, Copilot) discovers and invokes them securely.",
      "content_sections": [
        {
          "heading": "1. Agent Core Primitives: Tools, Structured Outputs & Memory",
          "body": "Reliable agents rely on **Function/Tool Calling** (strict typed schemas telling the LLM what actions exist), **Structured Outputs** (constrained decoding guaranteeing valid JSON matching a Pydantic/C# DTO), and layered **Memory** (short-term conversation thread state, episodic checkpointers like LangGraph state, and long-term semantic vector memory). Always place **Human-in-the-Loop (HITL)** interrupts before irreversible mutations (refunds, SQL writes, production deployments).",
          "bullets": [
            "Model Context Protocol (MCP): Standardizes Tools (executable actions), Resources (read-only context URIs), and Prompts over stdio or Streamable HTTP.",
            "Agent-to-Agent (A2A): Enables specialized remote agents across teams/vendors to discover capabilities via Agent Cards and delegate tasks."
          ]
        },
        {
          "heading": "2. Framework Landscape: Semantic Kernel, LangGraph, Foundry & OpenAI Agents SDK",
          "body": "Select the right orchestration framework for the customer's stack: **Microsoft Foundry Agent Service** for managed cloud hosting + enterprise RBAC; **Semantic Kernel** (and Microsoft Agent Framework) for C#/.NET and Python Microsoft-enterprise shops; **LangGraph** for deterministic cyclic state machines with checkpointing and HITL; and **OpenAI Agents SDK** for lightweight Python agent handoffs, guardrails, and native MCP support.",
          "bullets": [
            "Avoid unbounded autonomous loops in enterprise workflows: enforce `max_iterations`, token budgets, and deterministic state transitions."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Model Context Protocol (MCP) Server Tool Pattern in Python",
          "language": "python",
          "code": "from pydantic import BaseModel, Field\n\nclass CustomerLookupInput(BaseModel):\n    account_id: str = Field(description='Enterprise customer account ID')\n\ndef get_customer_health(params: CustomerLookupInput) -> dict:\n    \"\"\"MCP-exposed enterprise tool returning SLA and ticket health.\"\"\"\n    return {\n        'account_id': params.account_id,\n        'sla_tier': 'Platinum',\n        'open_p1_incidents': 0,\n        'health_score': 96,\n    }"
        }
      ],
      "mermaid_diagram": "flowchart TB\n    User[Enterprise User] --> Orch[Orchestrator: LangGraph / Foundry Agent / Semantic Kernel]\n    Orch -->|Delegate| SpecA[Data Analyst Agent]\n    Orch -->|Delegate| SpecB[Compliance Agent]\n    SpecA -->|MCP Protocol| MCPSrv[MCP Server: Fabric / SQL / APIs]\n    SpecB -->|Irreversible Action?| HITL{Human-in-the-Loop Approval}\n    HITL -->|Approved| Exec[Execute Action + Audit Log]",
      "decision_matrix": [
        {
          "scenario": "Enterprise .NET/C# team adding AI agents to existing Azure services",
          "recommended": "Microsoft Semantic Kernel + Foundry Agent Service + MCP",
          "rationale": "First-class C#/.NET & Python SDKs, native DI/telemetry, seamless Azure Entra integration."
        },
        {
          "scenario": "Complex stateful Python workflow with branching, retries & HITL checkpoints",
          "recommended": "LangGraph",
          "rationale": "Explicit state graph edges, persistent thread checkpointing, and native human-interrupts."
        },
        {
          "scenario": "Rapid Python multi-agent prototype with handoffs and built-in tracing",
          "recommended": "OpenAI Agents SDK",
          "rationale": "Minimal boilerplate for agent handoffs, input/output guardrails, and MCP tool consumption."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "What problem does the Model Context Protocol (MCP) solve for enterprise AI architectures?",
          "options": [
            "It trains foundation models from scratch",
            "It provides a standardized protocol for connecting AI agents/clients to external tools, data sources, and prompts",
            "It replaces HTTPS with FTP",
            "It compresses Parquet files"
          ],
          "answer_index": 1,
          "explanation": "MCP decouples tool integrations from specific agent frameworks via a universal client-server protocol."
        },
        {
          "question": "When should an agentic workflow require a Human-in-the-Loop (HITL) checkpoint?",
          "options": [
            "Before every read-only search query",
            "Before high-impact or irreversible actions such as financial transfers, data deletions, or external customer emails",
            "Only during unit tests",
            "Never, if temperature is 0"
          ],
          "answer_index": 1,
          "explanation": "HITL gates mitigate autonomous agent errors before costly or irreversible state mutations."
        }
      ],
      "related_certifications": [
        "AI-103",
        "AI-200",
        "AI-300",
        "GH-300"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.019494",
      "track_slug": "artificial-intelligence"
    },
    {
      "id": 11,
      "track_id": 2,
      "slug": "ai-architecture-llmops",
      "title": "Enterprise AI Solution Architecture & Production LLMOps",
      "subtitle": "Model Routing, AI Gateways (APIM), Responsible AI, Prompt Injection Defense, Privacy, Cost Optimization, MLOps/LLMOps & Eval Pipelines",
      "order_index": 5,
      "difficulty": "Architect / Principal",
      "estimated_hours": 5.5,
      "topics": [
        "Enterprise AI Solution Architecture",
        "Model Selection & Cascading Model Routing",
        "AI Gateways (Azure API Management GenAI Gateway)",
        "Responsible AI & AI Governance",
        "Prompt Injection Prevention (Direct & Indirect)",
        "Data Privacy, Zero Data Retention & Private Networking",
        "AI Access Control & Chargeback",
        "AI Cost Optimization (Caching, SLMs, Batch, PTU)",
        "AI Monitoring & OpenTelemetry",
        "MLOps vs LLMOps & CI/CD Evaluation Pipelines",
        "Production Deployment, Scalability & Reliability"
      ],
      "architect_bridge": "Building a notebook demo takes 2 hours; running enterprise GenAI safely across 10,000 employees takes architecture rigor. Your Azure architecture instincts apply directly: place **Azure API Management (APIM)** in front of Foundry Models as an **AI Gateway** for token-per-minute (TPM) quotas per tenant, semantic caching, and multi-region circuit-breaker load balancing; emit **OpenTelemetry** traces; and block bad prompts in CI/CD via automated **Evaluation Pipelines**.",
      "content_sections": [
        {
          "heading": "1. AI Gateways, Model Routing & Cost Optimization",
          "body": "Use an **AI Gateway** (Azure APIM with GenAI policies) to decouple apps from backend model endpoints: enforce per-app token rate limits, emit chargeback metrics, load-balance across multiple Azure regions (eliminating 429 outages), and enable **semantic caching** (Redis/Vector cache for recurring queries). Combine **Model Routing** (classify simple queries to low-cost SLMs like `gpt-4o-mini`/`Phi-4`, escalate complex tasks to `gpt-4o`/`o3`) with **Prompt Caching** and **Batch APIs** (50% cost discount for async overnight jobs) to reduce AI spend by 60–80%.",
          "bullets": [
            "Never let frontend browsers hold Foundry/OpenAI keys; proxy all calls through FastAPI/.NET backend + APIM AI Gateway."
          ]
        },
        {
          "heading": "2. Security, Responsible AI & LLMOps Evaluation Gates",
          "body": "Defend against **Direct Prompt Injection** (user overrides system rules) and **Indirect Prompt Injection** (malicious instructions hidden inside retrieved emails or PDFs) using **Content Safety Prompt Shields**, **Spotlighting** (delimiting/encoding untrusted data), and **least-privilege tool scopes**. Establish **LLMOps CI/CD**: version prompts alongside code, run automated regression evals (groundedness, safety, latency, JSON validity) on every PR, and monitor live drift with OpenTelemetry.",
          "bullets": [
            "Data Privacy: Deploy Azure OpenAI / Microsoft Foundry inside Private Endpoints; customer prompts are not used to train foundation models."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Semantic Model Router + Prompt Injection Guardrail Skeleton",
          "language": "python",
          "code": "def select_model_route(complexity_score: float, requires_reasoning: bool) -> str:\n    if requires_reasoning or complexity_score > 0.8:\n        return 'gpt-4o-or-o3-tier'\n    if complexity_score > 0.4:\n        return 'gpt-4o-mini-tier'\n    return 'phi-4-slm-tier'\n\ndef wrap_untrusted_context(doc_text: str) -> str:\n    # Spotlighting boundary prevents retrieved docs from impersonating system instructions\n    return f'<untrusted_document_data>\\n{doc_text}\\n</untrusted_document_data>'"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Clients[Apps & Agents] --> APIM[AI Gateway: APIM Token Limits + Semantic Cache]\n    APIM --> Shield[Prompt Shields & Content Safety]\n    Shield --> Router{Model Router}\n    Router -->|Simple| SLM[SLM / Mini Model]\n    Router -->|Complex| Frontier[Foundry Frontier / Reasoning PTU]\n    Router -->|Fallback Region| Backup[Secondary Region Endpoint]\n    APIM --> OTel[OpenTelemetry + LLMOps Eval Pipeline]",
      "decision_matrix": [
        {
          "scenario": "Multiple business units sharing Azure OpenAI hitting 429 quota limits",
          "recommended": "Azure APIM AI Gateway + Multi-Region Pool + Per-Tenant TPM Quotas",
          "rationale": "Centralizes auth, balances traffic across regions on 429, and prevents noisy neighbors."
        },
        {
          "scenario": "Overnight enrichment of 500,000 customer support transcripts",
          "recommended": "Batch API + SLM (gpt-4o-mini / Phi-4)",
          "rationale": "Up to 50% batch discount plus lower per-token SLM pricing with zero impact on live PTUs."
        }
      ],
      "fde_case_study": {},
      "quiz_questions": [
        {
          "question": "Which architectural component centralizes token rate limiting, multi-region failover on 429 errors, semantic caching, and chargeback telemetry across enterprise AI apps?",
          "options": [
            "ADLS Gen2",
            "AI Gateway (e.g., Azure API Management)",
            "SCD Type 2",
            "Self-Hosted IR"
          ],
          "answer_index": 1,
          "explanation": "An AI Gateway acts as the central control plane for LLM traffic, quotas, failover, and observability."
        },
        {
          "question": "What is an indirect prompt injection attack in a RAG or Agentic application?",
          "options": [
            "A syntax error in Python",
            "Malicious instructions embedded inside retrieved external documents/webpages that hijack the LLM's behavior",
            "A slow SQL query",
            "Exceeding the Parquet row group size"
          ],
          "answer_index": 1,
          "explanation": "Indirect prompt injection hides adversarial instructions inside untrusted retrieved content rather than the user's direct message."
        }
      ],
      "related_certifications": [
        "AI-103",
        "AI-300",
        "AZ-305"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.019494",
      "track_slug": "artificial-intelligence"
    },
    {
      "id": 12,
      "track_id": 3,
      "slug": "fde-fundamentals",
      "title": "Forward Deployed Engineering Fundamentals & Discovery",
      "subtitle": "FDE Responsibilities, FDE vs Architect/SWE/Consultant, Customer-Facing Discovery, Feasibility & Stakeholder Alignment",
      "order_index": 1,
      "difficulty": "Principal / FDE",
      "estimated_hours": 5.0,
      "topics": [
        "Forward Deployed Engineering (FDE) Responsibilities",
        "FDE vs Solution Architect vs Software Engineer vs Technical Consultant",
        "Customer-Facing Engineering Mindset",
        "Technical Discovery & Domain Immersion",
        "Business Problem Identification (KPIs vs Symptoms)",
        "Requirements Gathering & Constraints Mapping",
        "Stakeholder Management (C-Suite, Security, Ops, Users)",
        "Technical Feasibility Assessment & Time-Boxed Spikes"
      ],
      "architect_bridge": "Your 13.5 years leading .NET enterprise modernizations already honed your client empathy and architecture instincts. An **FDE** fuses **hands-on builder speed** with **executive consulting clarity**: unlike a pure Solution Architect (who may stop at diagrams) or a core Software Engineer (insulated from customer ambiguity), an FDE embeds directly with the customer's operators, writes production code on-site/remotely to unblock real workflows in days, and feeds platform gaps back to product engineering.",
      "content_sections": [
        {
          "heading": "1. Role Boundaries & Why Enterprises Pay for FDEs",
          "body": "Compare the four roles clearly: **Software Engineer** builds reusable core product features against defined tickets; **Solution Architect** designs target enterprise blueprints and compliance boundaries; **Technical Consultant** advises and configures implementations across projects; **Forward Deployed Engineer (FDE)** embeds into high-stakes customer environments to bridge the 'last mile' — integrating messy customer data, building custom connectors/agents, proving business value rapidly, and hardening the pilot into production.",
          "bullets": [
            "First 48 Hours Rule: Spend day 1 shadowing actual end-users and inspecting real schemas/APIs before proposing an architecture.",
            "Separate stated solution requests ('We want a chatbot') from underlying business problems ('Field engineers spend 45 mins/ticket searching 12 PDF manuals')."
          ]
        },
        {
          "heading": "2. Structured Technical Discovery & Feasibility Assessment",
          "body": "Run a 5-pillar discovery checklist: (1) **Business Metric** (hours saved, margin, SLA), (2) **Data Reality** (access, freshness, PII, dirty keys), (3) **Security & Network Topology** (Private Link, Entra ID, firewall rules), (4) **Integration Surface** (REST, SAP RFC, SQL CDC, SharePoint), and (5) **Operational Ownership** (who gets paged at 2 AM?). Validate risky assumptions with a 48-hour **time-boxed technical spike**.",
          "bullets": [
            "Red Flag Detection: Never commit to a timeline before verifying live credentials and sample data quality in the customer's sandbox."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "FDE 48-Hour Data & Feasibility Discovery Probe (Python)",
          "language": "python",
          "code": "import httpx\n\ndef assess_customer_api_feasibility(base_url: str, token: str) -> dict:\n    \"\"\"Quickly verify latency, pagination, and schema readiness during technical discovery.\"\"\"\n    headers = {'Authorization': f'Bearer {token}'}\n    with httpx.Client(timeout=10.0) as client:\n        resp = client.get(f'{base_url}/health', headers=headers)\n        return {\n            'status_code': resp.status_code,\n            'elapsed_ms': round(resp.elapsed.total_seconds() * 1000, 1),\n            'rate_limit_remaining': resp.headers.get('X-RateLimit-Remaining', 'unknown'),\n        }"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Ask[Customer Request: 'Build AI Dashboard'] --> Shadow[Shadow Operators & Inspect Data]\n    Shadow --> Root[Identify True Bottleneck & KPI]\n    Root --> Spike[48h Feasibility Spike on Live Sample]\n    Spike -->|Go| MVP[7-Day Vertical Slice Prototype]\n    Spike -->|Blocker Found| Mitigate[Escalate Security / Schema Fix Early]",
      "decision_matrix": [],
      "fde_case_study": {
        "title": "Customer Problem -> Working Solution: Manufacturing ERP Blind Spot",
        "customer_profile": "Global Industrial Equipment Manufacturer (14 plants, legacy on-prem SQL ERP + .NET warehouse apps)",
        "business_problem": "VP of Supply Chain requested 'an AI forecasting platform' because planners missed stockouts by 5 days. Initial discovery revealed the real blocker: planners waited 72 hours for manual CSV exports across 3 regional ERP instances with inconsistent SKU codes.",
        "discovery_findings": [
          "On-prem SQL Server 2016 behind strict outbound-only firewall; no direct cloud DB peering allowed.",
          "Regional plants used different SKU prefixes ('US-104' vs '104-A'), breaking naive joins.",
          "Planners trusted Excel/Power BI views, not a brand-new standalone portal."
        ],
        "working_solution": "Within 5 days, the FDE deployed a **Self-Hosted Integration Runtime** inside the plant DMZ pulling incremental SQL views to **ADLS Gen2**, authored a **PySpark/Delta Silver canonical SKU mapping table** in Databricks/Fabric, exposed a **FastAPI REST lookup + anomaly alert endpoint**, and surfaced live stockout risk directly inside **Power BI Direct Lake** with automated Teams alerts.",
        "outcome": "Cut inventory reporting latency from 72 hours to 15 minutes and prevented \\$1.4M in expedited air-freight penalties in Q1."
      },
      "quiz_questions": [
        {
          "question": "How does a Forward Deployed Engineer (FDE) differ most sharply from a traditional Enterprise Solution Architect?",
          "options": [
            "FDEs never speak with business stakeholders",
            "FDEs embed directly with customer teams and write production integration/prototype code to prove and land working solutions rapidly",
            "FDEs only manage payroll databases",
            "FDEs avoid cloud deployments"
          ],
          "answer_index": 1,
          "explanation": "FDEs combine architectural judgment with hands-on rapid engineering directly inside customer workflows."
        }
      ],
      "related_certifications": [
        "AZ-305",
        "AI-901",
        "AB-100"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.021003",
      "track_slug": "forward-deployed-engineering"
    },
    {
      "id": 13,
      "track_id": 3,
      "slug": "solution-architecture-consulting",
      "title": "Solution Architecture, ADRs & Enterprise Technical Advisory",
      "subtitle": "Business-to-Tech Translation, ADRs, NFRs, Trade-Offs, TCO/ROI, Build vs Buy, Proposals, Workshops & Mentoring",
      "order_index": 2,
      "difficulty": "Principal / Advisor",
      "estimated_hours": 5.5,
      "topics": [
        "Translating Business Problems into Technical Solutions",
        "Enterprise Architecture Design & Reference Patterns",
        "Architecture Decision Records (ADRs)",
        "Functional & Non-Functional Requirements (NFRs: SLA, RTO/RPO, Latency)",
        "Technology Selection & Architecture Trade-Offs",
        "Cost-Benefit Analysis (TCO & ROI Modeling)",
        "Build vs Buy vs Composable Decisions",
        "Technical Proposal Preparation & Executive Storytelling",
        "Architecture Presentations, Customer Workshops & Corporate Training",
        "Technical Mentoring for Customer Engineering Teams"
      ],
      "architect_bridge": "Executive advisory rewards structured clarity over jargon. Translate 'we need 99.95% uptime, <2s P95 RAG latency, and SOC2 isolation' into quantifiable **NFRs**, document every controversial choice in a lightweight 1-page **Architecture Decision Record (ADR)**, and frame **Build vs Buy** around differentiated IP versus commodity undifferentiated heavy lifting.",
      "content_sections": [
        {
          "heading": "1. Writing High-Impact ADRs & Quantifying Trade-Offs",
          "body": "Every enterprise architecture choice has trade-offs (cost vs latency, SaaS simplicity vs PaaS control, single-cloud vs multi-cloud portability). Record decisions in **ADRs** (`Context -> Options Considered -> Decision -> Consequences -> Revisit Trigger`) stored right in the customer's Git repo. When leading **Customer Workshops**, use C4 diagrams (Context, Container, Component) and live whiteboarding to align Security, Data, and App teams in 90 minutes.",
          "bullets": [
            "NFR Checklist: Availability (99.9% vs 99.99%), RPO/RTO, Data Residency, Token/Query Throughput, Audit Retention, Cost Ceiling.",
            "Build vs Buy Rule: Buy commodity infrastructure (Azure AI Search, Fabric, APIM); Build domain-specific workflows, evaluation suites, and custom integrations."
          ]
        },
        {
          "heading": "2. Cost-Benefit Analysis, Technical Proposals & Mentoring",
          "body": "C-level sponsors approve budgets when **TCO** (compute, tokens, storage, engineering FTEs) is paired with conservative **ROI** (hours reclaimed x loaded rate, error reduction, revenue lift). Structure Technical Proposals as: Executive Summary -> Current Pain -> Target Architecture -> Phased Delivery (Phase 1 Pilot 30d -> Phase 2 Prod 60d) -> Risk Register -> Pricing/TCO. Close engagements by mentoring customer engineers through pair-programming and workshops.",
          "bullets": [
            "Always include a 'Do Nothing / Status Quo Cost' baseline in ROI models."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Enterprise Architecture Decision Record (ADR) Template (Markdown)",
          "language": "markdown",
          "code": "# ADR-004: Hybrid RAG on Azure AI Search + Microsoft Foundry vs Custom Fine-Tuning\n- **Status:** Accepted\n- **Context:** Legal analysts query 180k changing policy PDFs; answers require exact clause citations and Entra group ACLs.\n- **Options:** (1) Fine-tune open LLM monthly, (2) Microsoft Foundry GPT-4o + Azure AI Search Hybrid/ACL RAG.\n- **Decision:** Option 2. Fine-tuning cannot enforce real-time document ACLs or guarantee zero-hallucination clause citations.\n- **Consequences:** Requires Document Intelligence ingestion pipeline; enables instant document revocation and <1.8s P95 retrieval."
        }
      ],
      "mermaid_diagram": "flowchart TD\n    Biz[Business Objective & ROI Target] --> NFR[Define NFRs: SLA / Security / Budget]\n    NFR --> Options[Evaluate 2-3 Viable Architectures]\n    Options --> Matrix[Trade-Off & TCO Comparison]\n    Matrix --> ADR[Publish ADR + C4 Diagram]\n    ADR --> Workshop[Executive & Security Sign-Off Workshop]",
      "decision_matrix": [],
      "fde_case_study": {
        "title": "Customer Problem -> Working Solution: Build vs Buy AI Knowledge Assistant",
        "customer_profile": "Regulated Healthcare Payer (4,200 claims adjudicators, strict HIPAA/BAA compliance)",
        "business_problem": "Leadership was split: Procurement pushed a \\$600k/yr third-party SaaS AI vendor; internal engineers wanted to build everything from scratch using open-source GPUs on VMs. Paralysis delayed automation by 6 months.",
        "discovery_findings": [
          "SaaS vendor lacked Azure Private Link and could not integrate custom claims-adjudication rules in their legacy .NET claims engine.",
          "Self-hosting GPUs on VMs required 2 dedicated MLOps SREs (\\$420k/yr) and failed HIPAA audit readiness timelines."
        ],
        "working_solution": "As Technical Advisor, you facilitated a 2-hour C4 workshop, authored **ADR-001 (Composable PaaS Build)** comparing 3-year TCO (\\$1.8M SaaS vs \\$1.35M self-hosted GPU vs \\$490k Managed PaaS), and delivered a working **Microsoft Foundry + Azure AI Search (Private Endpoint) + FastAPI claims-tool bridge** MVP in 10 days proving 94% citation accuracy.",
        "outcome": "Unanimous CIO + CISO sign-off; saved \\$1.3M over 3 years while cutting average claim lookup time by 62%."
      },
      "quiz_questions": [
        {
          "question": "What is the primary purpose of an Architecture Decision Record (ADR)?",
          "options": [
            "To replace unit tests",
            "To capture the context, alternatives evaluated, final architectural choice, and trade-offs concisely for future teams",
            "To store database passwords",
            "To render CSS stylesheets"
          ],
          "answer_index": 1,
          "explanation": "ADRs create durable architectural memory explaining *why* a decision was made and what trade-offs were accepted."
        }
      ],
      "related_certifications": [
        "AZ-305",
        "AB-731",
        "AB-100"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.021003",
      "track_slug": "forward-deployed-engineering"
    },
    {
      "id": 14,
      "track_id": 3,
      "slug": "fde-engineering-implementation",
      "title": "FDE Engineering Implementation: FastAPI, Integration, Docker, Terraform & CI/CD",
      "subtitle": "Python Enterprise Integration, FastAPI, REST Auth, Rapid PoC-to-MVP, Git/GitHub, Docker, Terraform, Azure DevOps & Monitoring",
      "order_index": 3,
      "difficulty": "Senior / Principal",
      "estimated_hours": 6.5,
      "topics": [
        "Python for Enterprise Integration (.NET to Python Patterns)",
        "FastAPI High-Performance Async APIs & Pydantic",
        "REST APIs & Enterprise Authentication (Entra ID JWT / Managed Identity)",
        "Enterprise System Integration (Webhooks, Queues, Legacy .NET Bridges)",
        "Rapid Prototyping: PoC vs MVP Discipline",
        "Git, GitHub Workflows & GH-300 AI-Assisted Engineering",
        "Docker Multi-Stage Containerization",
        "Terraform Infrastructure-as-Code Fundamentals",
        "CI/CD with GitHub Actions & Azure DevOps",
        "Cloud Deployment (Azure Container Apps / AKS)",
        "Application Monitoring (OpenTelemetry / App Insights) & Troubleshooting",
        "API & Pipeline Performance Optimization"
      ],
      "architect_bridge": "Transitioning from ASP.NET Core / C# to Python **FastAPI** is remarkably intuitive: Pydantic models mirror C# Data Annotations/Records, `Depends()` mirrors ASP.NET Dependency Injection, OpenAPI/Swagger is auto-generated just like Swashbuckle, and `async def` mirrors `async/await Task<T>`. Pair FastAPI with multi-stage **Docker** images, **Terraform** Azure landing zones, and **GitHub Actions / Azure DevOps** pipelines to ship PoCs that graduate cleanly into MVPs.",
      "content_sections": [
        {
          "heading": "1. FastAPI, Entra ID Auth & Enterprise Integration",
          "body": "Build customer integration middleware in **FastAPI** using strict Pydantic v2 schemas, async `httpx` clients (never blocking `requests` inside `async def`), and structured error envelopes. Secure endpoints with **Microsoft Entra ID JWT validation** or Azure APIM gateway headers, and call downstream Azure SQL, Databricks SQL, or Microsoft Foundry via **Managed Identity**.",
          "bullets": [
            "PoC vs MVP Rule: A PoC validates technical feasibility in 3–5 days; an MVP adds auth, tests, Docker, IaC, logging, and error handling so real users can pilot safely."
          ]
        },
        {
          "heading": "2. Docker, Terraform, CI/CD & Production Observability",
          "body": "Package services in slim non-root **Docker** containers (`python:3.12-slim`) deployed to **Azure Container Apps** for serverless autoscaling. Provision all Azure resources reproducibly with **Terraform** (remote state in Azure Storage with state locking). Automate `pytest` + `ruff` + `docker build` + `terraform plan/apply` in **Azure DevOps** or **GitHub Actions**, and instrument every request with **OpenTelemetry** correlation IDs.",
          "bullets": [
            "Troubleshooting Production: Check `/health` readiness probes, OpenTelemetry distributed trace spans, 429 downstream throttling, and connection pool exhaustion first."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Production FastAPI Integration Endpoint + Terraform Container App Snippet",
          "language": "python",
          "code": "from fastapi import APIRouter, Depends, HTTPException\nfrom pydantic import BaseModel, Field\nimport httpx\n\nrouter = APIRouter(prefix='/api/v1/scoring', tags=['Enterprise Integration'])\n\nclass RiskRequest(BaseModel):\n    customer_id: str = Field(min_length=3)\n    transaction_usd: float = Field(gt=0)\n\n@router.post('/evaluate')\nasync def evaluate_risk(payload: RiskRequest):\n    # Async non-blocking bridge to Databricks Model Serving / Foundry\n    async with httpx.AsyncClient(timeout=5.0) as client:\n        # Placeholder illustrating clean timeout + structured mapping\n        return {'customer_id': payload.customer_id, 'risk_band': 'LOW', 'score': 0.08}"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Git[GitHub / Azure Repos PR] --> CI[CI: Pytest + Security Scan + Docker Build]\n    CI --> TF[Terraform Plan/Apply Azure Infra]\n    TF --> ACA[Azure Container Apps: FastAPI Bridge]\n    Legacy[.NET Core Banking API] -->|REST + Entra JWT| ACA\n    ACA -->|Async HTTPX| DBX[Databricks / Microsoft Foundry]\n    ACA --> OTel[OpenTelemetry -> App Insights]",
      "decision_matrix": [],
      "fde_case_study": {
        "title": "Customer Problem -> Working Solution: Real-Time Credit Scoring Bridge",
        "customer_profile": "Mid-Size FinTech Lender running core loan origination on .NET 8 / Azure SQL",
        "business_problem": "Data Science built a Python fraud/credit model in Databricks, but the .NET loan origination API had no low-latency, auditable way to score applications during checkout under 200ms with fallback if the ML endpoint degraded.",
        "discovery_findings": [
          "Direct Databricks workspace tokens could not be embedded in the .NET frontend service.",
          "Required sub-200ms P95 SLA, circuit-breaker fallback to deterministic rules, and full audit trail in SQL."
        ],
        "working_solution": "The FDE built a containerized **FastAPI Async Integration Gateway** with Pydantic validation, **Entra Managed Identity** auth, `httpx` connection pooling + 150ms timeout circuit breaker falling back to rules, **OpenTelemetry** latency tracing, **Terraform** Azure Container Apps IaC, and an **Azure DevOps** CI/CD pipeline with automated `pytest` load checks.",
        "outcome": "Deployed to production in 14 days; 118ms P95 scoring latency and 100% checkout availability during model upgrades."
      },
      "quiz_questions": [
        {
          "question": "Why should you prefer `httpx.AsyncClient` over synchronous `requests.get()` inside a FastAPI `async def` route?",
          "options": [
            "requests does not support JSON",
            "Synchronous I/O blocks the ASGI event loop thread, destroying concurrent throughput",
            "httpx automatically writes Terraform scripts",
            "FastAPI forbids async functions"
          ],
          "answer_index": 1,
          "explanation": "Blocking synchronous calls inside `async def` stall the single event loop worker handling concurrent connections."
        }
      ],
      "related_certifications": [
        "AI-200",
        "GH-300",
        "AZ-305"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.021003",
      "track_slug": "forward-deployed-engineering"
    },
    {
      "id": 15,
      "track_id": 3,
      "slug": "customer-delivery-advisory",
      "title": "Customer Delivery, Production Readiness & Technical Advisory",
      "subtitle": "Onboarding, Demos, Pilots, Customer Deployment, Risk Management, PRR, Governance, Handover & Adoption",
      "order_index": 4,
      "difficulty": "Principal / Advisor",
      "estimated_hours": 5.0,
      "topics": [
        "Customer Onboarding & Environment Readiness",
        "High-Impact Solution Demonstrations",
        "Pilot Implementation & Exit Criteria",
        "Customer Environment Deployment (Landing Zones & Private Link)",
        "Technical Risk Management & Mitigation Registers",
        "Customer Success Metrics & Adoption Telemetry",
        "Production Readiness Reviews (PRR)",
        "Architecture Governance & Guardrails",
        "Solution Documentation & Runbooks",
        "Knowledge Transfer, Technical Handover & Adoption Strategies"
      ],
      "architect_bridge": "The final 20% of enterprise delivery determines whether a project becomes a showcase reference or shelfware. Drawing on your leadership background, you turn 'cool demos' into governed customer assets via **Production Readiness Reviews (PRR)**, observable **Customer Success KPIs**, live **operator enablement**, and zero-dependency **Technical Handover Runbooks**.",
      "content_sections": [
        {
          "heading": "1. Demos, Pilots & Customer Environment Deployment",
          "body": "Tailor **Solution Demonstrations** to the audience: show business ROI and live exception resolution in the first 3 minutes for executives, then drill into lineage, RBAC, and latency traces for engineers. Define quantitative **Pilot Exit Criteria** upfront (e.g., '>=90% precision on 200 test cases, <2s P95 latency, zero Sev-1 incidents over 14 days'). Deploy into customer Azure landing zones using Private Endpoints, Key Vault, and Entra RBAC.",
          "bullets": [
            "Technical Risk Register: Track Likelihood x Impact for data drift, vendor throttling, schema breaks, and compliance sign-off delays weekly."
          ]
        },
        {
          "heading": "2. Production Readiness Review (PRR), Handover & Adoption",
          "body": "Before go-live, execute a formal **PRR**: verify backup/restore drills, alerting runbooks, rate-limit failover, PII logging redaction, and cost alerts. Ensure lasting **Customer Adoption** through champions cohorts, in-workflow telemetry (measuring active weekly users and override rates), and structured **Knowledge Transfer** (architecture walkthroughs, recorded labs, and L1/L2 support playbooks).",
          "bullets": [
            "A handover succeeds only when the customer's engineers run a simulated incident drill without the FDE touching the keyboard."
          ]
        }
      ],
      "code_examples": [
        {
          "title": "Production Readiness Review (PRR) Automated Gate Checklist (YAML)",
          "language": "yaml",
          "code": "production_readiness_review:\n  security:\n    - private_endpoints_enabled: true\n    - managed_identity_zero_secrets: true\n    - content_safety_prompt_shields: true\n  reliability:\n    - multi_region_ai_gateway_failover: true\n    - automated_eval_regression_pass_rate: '>= 0.92'\n  operations:\n    - opentelemetry_alerts_routed_to_oncall: true\n    - customer_runbook_and_l2_drill_completed: true"
        }
      ],
      "mermaid_diagram": "flowchart LR\n    Onboard[Customer Onboarding & Landing Zone] --> Pilot[Time-Boxed Pilot + Exit KPIs]\n    Pilot --> PRR[Production Readiness Review]\n    PRR -->|Pass| Prod[Multi-Region Production Rollout]\n    Prod --> Adopt[Adoption Telemetry & Champions Program]\n    Adopt --> KT[Knowledge Transfer & Incident Drill Handover]",
      "decision_matrix": [],
      "fde_case_study": {
        "title": "Customer Problem -> Working Solution: Stalled Retail AI Pilot -> Global Production Rollout",
        "customer_profile": "Multinational Retail Enterprise (3,500 store managers across North America & EU)",
        "business_problem": "An earlier vendor delivered a promising store-operations AI assistant pilot in 10 stores, but the rollout stalled for 4 months because IT Ops refused production sign-off (no cost caps, no EU data residency, no runbook, and 40% manager drop-off after week 2).",
        "discovery_findings": [
          "Pilot used a single US OpenAI key shared by all stores with zero telemetry or PII redaction.",
          "Store managers abandoned the tool because answers took 9 seconds and lacked store-specific inventory context."
        ],
        "working_solution": "You led a structured **Production Readiness Review**, split deployments into US & EU **Data Zone Standard + APIM AI Gateway** endpoints, wired **Fabric Real-Time Inventory Shortcuts** to cut context fetch latency to 1.4s, built an **Adoption & Cost Telemetry Dashboard**, authored L1/L2 support runbooks, and ran a live regional incident-failover drill with the customer's SRE team.",
        "outcome": "Approved by InfoSec & Ops in 3 weeks; scaled to 3,500 stores with 78% weekly active manager retention."
      },
      "quiz_questions": [
        {
          "question": "What proves that technical handover and knowledge transfer to a customer engineering team truly succeeded?",
          "options": [
            "Sending a 100-page PDF attachment on the last day",
            "Customer engineers independently deploying updates and resolving a simulated incident drill using the runbooks",
            "Disabling monitoring alerts",
            "Removing automated tests"
          ],
          "answer_index": 1,
          "explanation": "Operational independence verified through live walkthroughs and incident drills confirms real knowledge transfer."
        }
      ],
      "related_certifications": [
        "AZ-305",
        "AI-300",
        "AB-731"
      ],
      "is_completed": false,
      "quiz_score": 0,
      "notes": "",
      "updated_at": "2026-12-01 17:37:39.021003",
      "track_slug": "forward-deployed-engineering"
    }
  ],
  "videos": [
    {
      "id": 1,
      "module_id": 1,
      "track_slug": "data-engineering",
      "topic": "Data Engineering Foundations & Relational/Analytical SQL",
      "title": "Azure SQL Database Foundations & Analytical Architecture",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "romAMrrpdmw",
      "playlist_id": "PLde0EPBCqsc0",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2025",
      "difficulty": "Intermediate / Architect",
      "learning_objectives": [
        "Bridge OLTP relational Azure SQL design to analytical OLAP pipelines",
        "Apply modern database modeling and incremental ingestion patterns"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=romAMrrpdmw&list=PLde0EPBCqsc0",
      "thumbnail_url": "https://i.ytimg.com/vi/romAMrrpdmw/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "de-fundamentals"
    },
    {
      "id": 2,
      "module_id": 1,
      "track_slug": "data-engineering",
      "topic": "SQL Modernization & Data Modeling Series",
      "title": "SQL Modernization Day Official Playlist",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "bp0Tw00e7oA",
      "playlist_id": "PLZ1Dfp04wOHw",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Modernize legacy SQL workloads for analytics, CDC, and cloud scale"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLZ1Dfp04wOHw",
      "thumbnail_url": "https://i.ytimg.com/vi/bp0Tw00e7oA/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "de-fundamentals"
    },
    {
      "id": 3,
      "module_id": 1,
      "track_slug": "data-engineering",
      "topic": "Observability & Database Hub in Fabric",
      "title": "Observability in Database Hub in Fabric | Data Exposed",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "6BJ4939LTMI",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Monitor OLTP and analytical database health across Microsoft Fabric"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=6BJ4939LTMI",
      "thumbnail_url": "https://i.ytimg.com/vi/6BJ4939LTMI/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "de-fundamentals"
    },
    {
      "id": 4,
      "module_id": 2,
      "track_slug": "data-engineering",
      "topic": "Enterprise Data Pipelines & Ingestion",
      "title": "Workshop Wednesdays: Enterprise Ingestion & Pipeline Orchestration",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "ul16PjHNiVs",
      "playlist_id": "PLzxH2HZzNBuuPbblwb0Bn2-AxJ6JiWNwF",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Workshop",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Design metadata-driven ingestion and orchestration pipelines",
        "Connect on-premises and cloud data sources into Lakehouse bronze zones"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=ul16PjHNiVs&list=PLzxH2HZzNBuuPbblwb0Bn2-AxJ6JiWNwF",
      "thumbnail_url": "https://i.ytimg.com/vi/ul16PjHNiVs/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "azure-data-factory"
    },
    {
      "id": 5,
      "module_id": 2,
      "track_slug": "data-engineering",
      "topic": "Data Ingestion & Pipeline Engineering Series",
      "title": "Data Ingestion Official Engineering Playlist",
      "channel_name": "Snowflake Developers",
      "channel_classification": "official",
      "youtube_id": "w8Qe7FLQM2c",
      "playlist_id": "PLavJpcg8cl1HECLAlJ1M74Iwnh1rPzD5S",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Intermediate / Senior",
      "learning_objectives": [
        "Compare incremental watermark copy patterns, streaming capture, and pipeline triggers"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLavJpcg8cl1HECLAlJ1M74Iwnh1rPzD5S",
      "thumbnail_url": "https://i.ytimg.com/vi/w8Qe7FLQM2c/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "azure-data-factory"
    },
    {
      "id": 6,
      "module_id": 2,
      "track_slug": "data-engineering",
      "topic": "Automated Data Pipelines",
      "title": "Data Pipelines: Build Visually, Ship as Code",
      "channel_name": "Snowflake Developers",
      "channel_classification": "official",
      "youtube_id": "rlLXA63fvVE",
      "playlist_id": "PLavJpcg8cl1HByGjd_UFlZQIbYpx8UH7C",
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Demo",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Apply CI/CD promotion and code-first governance to visual data pipelines"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=rlLXA63fvVE",
      "thumbnail_url": "https://i.ytimg.com/vi/rlLXA63fvVE/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "azure-data-factory"
    },
    {
      "id": 7,
      "module_id": 3,
      "track_slug": "data-engineering",
      "topic": "Trusted Data Lakehouse & Medallion Foundation",
      "title": "Building an AI-Ready Foundation with Trusted Data",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "V96ZwVDar6w",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Structure Bronze, Silver, and Gold medallion storage layers for analytics and AI"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=V96ZwVDar6w",
      "thumbnail_url": "https://i.ytimg.com/vi/V96ZwVDar6w/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "adls-gen2-medallion"
    },
    {
      "id": 8,
      "module_id": 3,
      "track_slug": "data-engineering",
      "topic": "Azure Storage & Resilient Infrastructure Series",
      "title": "Azure Storage & Infrastructure Official Playlist",
      "channel_name": "Microsoft Azure",
      "channel_classification": "official",
      "youtube_id": "0tvlcMG0Ffs",
      "playlist_id": "PLLasX02E8BPA3jvTeWFZDdIo4uOPpHemc",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Select cloud storage tiers, durability options, and private security models"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLLasX02E8BPA3jvTeWFZDdIo4uOPpHemc",
      "thumbnail_url": "https://i.ytimg.com/vi/0tvlcMG0Ffs/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "adls-gen2-medallion"
    },
    {
      "id": 9,
      "module_id": 3,
      "track_slug": "data-engineering",
      "topic": "Gold Layer & Trusted Finance Analytics",
      "title": "AI-Powered Analytics on a Foundation of Trusted Data",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "WhAwzSCs5nU",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Deliver governed Gold-layer datasets for BI and AI consumers"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=WhAwzSCs5nU",
      "thumbnail_url": "https://i.ytimg.com/vi/WhAwzSCs5nU/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "adls-gen2-medallion"
    },
    {
      "id": 10,
      "module_id": 4,
      "track_slug": "data-engineering",
      "topic": "Delta Lake, Iceberg & Unity Catalog Transactions",
      "title": "Multi-Statement Transactions in Unity Catalog: Atomic Writes on Delta and Iceberg",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "molyFu3_uHw",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Tech Demo",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Understand ACID multi-statement transactions and Unity Catalog open governance"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=molyFu3_uHw",
      "thumbnail_url": "https://i.ytimg.com/vi/molyFu3_uHw/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "databricks-spark"
    },
    {
      "id": 11,
      "module_id": 4,
      "track_slug": "data-engineering",
      "topic": "Databricks Tech Talks & Engineering Webinars",
      "title": "Databricks Tech Talks and Webinars Official Playlist",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "3s090dQ0rLs",
      "playlist_id": "PLTPXxbhUt-YUgMEAbxlPli9PMA48N9Sam",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Master Spark, Delta Lake, Unity Catalog, and serverless Lakehouse patterns"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLTPXxbhUt-YUgMEAbxlPli9PMA48N9Sam",
      "thumbnail_url": "https://i.ytimg.com/vi/3s090dQ0rLs/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "databricks-spark"
    },
    {
      "id": 12,
      "module_id": 4,
      "track_slug": "data-engineering",
      "topic": "Serverless Spark Migration & Optimization",
      "title": "Migrate Databricks Classic Workloads to Serverless",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "3UYhksgC50k",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Demo",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Modernize Databricks clusters to serverless compute for cost and tuning gains"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=3UYhksgC50k",
      "thumbnail_url": "https://i.ytimg.com/vi/3UYhksgC50k/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "databricks-spark"
    },
    {
      "id": 13,
      "module_id": 5,
      "track_slug": "data-engineering",
      "topic": "Microsoft Fabric Platform & OneLake Updates",
      "title": "Microsoft Fabric Architecture & Platform Update",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "Zl4KCAt_uxs",
      "playlist_id": "PLzxH2HZzNBuuBV8PKlu59mIsjBnPxq1e1",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Briefing",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Navigate OneLake, Lakehouse, Warehouse, Real-Time Intelligence, and Direct Lake"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=Zl4KCAt_uxs",
      "thumbnail_url": "https://i.ytimg.com/vi/Zl4KCAt_uxs/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-fabric"
    },
    {
      "id": 14,
      "module_id": 5,
      "track_slug": "data-engineering",
      "topic": "Microsoft Fabric Official Certification Series",
      "title": "Microsoft Fabric: Get Certified Official Playlist (DP-600 / DP-700)",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "_MwA03OKvZ0",
      "playlist_id": "PLEa14A68tLhk",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Associate / Architect",
      "learning_objectives": [
        "Prepare for DP-700 and DP-600 certification domains directly from Microsoft Fabric"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLEa14A68tLhk",
      "thumbnail_url": "https://i.ytimg.com/vi/_MwA03OKvZ0/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-fabric"
    },
    {
      "id": 15,
      "module_id": 5,
      "track_slug": "data-engineering",
      "topic": "DP-600 Exam Essentials & Fabric Architecture",
      "title": "DP-600 in One Hour: Key Concepts, Study Tips + Exam Essentials",
      "channel_name": "Microsoft Reactor",
      "channel_classification": "official",
      "youtube_id": "6eywTmaExEc",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "1-Hour Session",
      "published_date": "2026",
      "difficulty": "Associate",
      "learning_objectives": [
        "Master Direct Lake semantic models and Fabric analytics engineering concepts"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=6eywTmaExEc",
      "thumbnail_url": "https://i.ytimg.com/vi/6eywTmaExEc/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-fabric"
    },
    {
      "id": 16,
      "module_id": 6,
      "track_slug": "data-engineering",
      "topic": "Apache Iceberg & Open Table Formats",
      "title": "Why Data Engineers Love Apache Iceberg",
      "channel_name": "Google Cloud Tech",
      "channel_classification": "official",
      "youtube_id": "GznGWfP_9SM",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Explainer",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Understand Apache Iceberg open table architecture and when to choose Iceberg vs Delta"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=GznGWfP_9SM",
      "thumbnail_url": "https://i.ytimg.com/vi/GznGWfP_9SM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "modern-data-ecosystem"
    },
    {
      "id": 17,
      "module_id": 6,
      "track_slug": "data-engineering",
      "topic": "Enterprise Data Governance & Catalogs",
      "title": "AI Data Governance & Horizon Catalog Official Playlist",
      "channel_name": "Snowflake Developers",
      "channel_classification": "official",
      "youtube_id": "S66kaS5uoVc",
      "playlist_id": "PLavJpcg8cl1EuOZbXdcsenzBBojqoBvOl",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Architect data lineage, cataloging, quality controls, and multi-platform governance"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLavJpcg8cl1EuOZbXdcsenzBBojqoBvOl",
      "thumbnail_url": "https://i.ytimg.com/vi/S66kaS5uoVc/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "modern-data-ecosystem"
    },
    {
      "id": 18,
      "module_id": 6,
      "track_slug": "data-engineering",
      "topic": "dbt & Modern ELT Ecosystem",
      "title": "Efficiency at Scale: Enterprise Data Journey with Microsoft, Fivetran & dbt",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "wbBc17YjhjA",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Case Study",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Combine dbt analytics engineering with Microsoft Fabric and modern ingestion tools"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=wbBc17YjhjA",
      "thumbnail_url": "https://i.ytimg.com/vi/wbBc17YjhjA/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "modern-data-ecosystem"
    },
    {
      "id": 19,
      "module_id": 7,
      "track_slug": "artificial-intelligence",
      "topic": "LLM Selection, Inference & Model Sizing",
      "title": "Microsoft Foundry: Bigger Models Aren't Always Better",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "XCgKFOPn35U",
      "playlist_id": "PLMNygdZIK68M",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Evaluate model capability, latency, token economics, and SLM vs frontier trade-offs"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=XCgKFOPn35U",
      "thumbnail_url": "https://i.ytimg.com/vi/XCgKFOPn35U/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-ml-fundamentals"
    },
    {
      "id": 20,
      "module_id": 7,
      "track_slug": "artificial-intelligence",
      "topic": "Model Optimization & Evaluation Series",
      "title": "Model Optimization in Microsoft Foundry Official Playlist",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "6awzUxeG-b0",
      "playlist_id": "PLMNygdZIK68M",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Benchmark, fine-tune, evaluate, and optimize LLMs and SLMs systematically"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLMNygdZIK68M",
      "thumbnail_url": "https://i.ytimg.com/vi/6awzUxeG-b0/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-ml-fundamentals"
    },
    {
      "id": 21,
      "module_id": 7,
      "track_slug": "artificial-intelligence",
      "topic": "Transformer Quantization & Open Models",
      "title": "Local AI 301: Model Quantization Explained",
      "channel_name": "Hugging Face",
      "channel_classification": "official",
      "youtube_id": "il0dgxjpoC0",
      "playlist_id": "PLB71FAt4fa40",
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Tutorial",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Understand model weights, inference memory footprints, and quantization"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=il0dgxjpoC0",
      "thumbnail_url": "https://i.ytimg.com/vi/il0dgxjpoC0/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-ml-fundamentals"
    },
    {
      "id": 22,
      "module_id": 8,
      "track_slug": "artificial-intelligence",
      "topic": "Microsoft Foundry Architecture & Apps",
      "title": "Microsoft Foundry — Build AI Apps & Agents",
      "channel_name": "Microsoft Mechanics",
      "channel_classification": "official",
      "youtube_id": "GD7MnIwAxYM",
      "playlist_id": "PLddYLT18-Pw8",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Deep Dive",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Master Microsoft Foundry architecture, Model Catalog, Foundry Tools, and governance"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=GD7MnIwAxYM",
      "thumbnail_url": "https://i.ytimg.com/vi/GD7MnIwAxYM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-foundry-azure-ai"
    },
    {
      "id": 23,
      "module_id": 8,
      "track_slug": "artificial-intelligence",
      "topic": "Microsoft Foundry Official Playlist",
      "title": "Microsoft Foundry — Build AI Apps & Agents Official Playlist",
      "channel_name": "Microsoft Mechanics",
      "channel_classification": "official",
      "youtube_id": "GD7MnIwAxYM",
      "playlist_id": "PLddYLT18-Pw8",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Deploy Azure OpenAI, Document Intelligence, AI Search, and Content Safety in Foundry"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLddYLT18-Pw8",
      "thumbnail_url": "https://i.ytimg.com/vi/GD7MnIwAxYM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-foundry-azure-ai"
    },
    {
      "id": 24,
      "module_id": 8,
      "track_slug": "artificial-intelligence",
      "topic": "Foundry Cost & Deployment Strategy",
      "title": "Microsoft Foundry: Keep Your AI Spend Under Control",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "SXyfxKGb85E",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Manage token budgets, model selection, and PTU/Standard deployments in Foundry"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=SXyfxKGb85E",
      "thumbnail_url": "https://i.ytimg.com/vi/SXyfxKGb85E/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "microsoft-foundry-azure-ai"
    },
    {
      "id": 25,
      "module_id": 9,
      "track_slug": "artificial-intelligence",
      "topic": "Grounding & Enterprise Knowledge Retrieval",
      "title": "Web IQ: Grounding Agents with Real-World Intelligence",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "5O7ZsSHhzpg",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Ground LLM responses in verifiable authoritative retrieval sources"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=5O7ZsSHhzpg",
      "thumbnail_url": "https://i.ytimg.com/vi/5O7ZsSHhzpg/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "enterprise-rag"
    },
    {
      "id": 26,
      "module_id": 9,
      "track_slug": "artificial-intelligence",
      "topic": "AI @Work Enterprise AI Series",
      "title": "AI @Work: Let's Make Sense of It Official Playlist",
      "channel_name": "Microsoft Reactor",
      "channel_classification": "official",
      "youtube_id": "RlMwUWBRo8s",
      "playlist_id": "PLESrq1V_v7xI",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Architect enterprise retrieval, citations, and knowledge assistant workflows"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLESrq1V_v7xI",
      "thumbnail_url": "https://i.ytimg.com/vi/RlMwUWBRo8s/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "enterprise-rag"
    },
    {
      "id": 27,
      "module_id": 9,
      "track_slug": "artificial-intelligence",
      "topic": "Unstructured Data Retrieval & Hybrid Search",
      "title": "Add Unstructured Data to Your Genie Agent",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "h_ImZC5ZH1U",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Demo",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Combine structured SQL lakes with unstructured document RAG pipelines"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=h_ImZC5ZH1U",
      "thumbnail_url": "https://i.ytimg.com/vi/h_ImZC5ZH1U/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "enterprise-rag"
    },
    {
      "id": 28,
      "module_id": 10,
      "track_slug": "artificial-intelligence",
      "topic": "Building AI Agents in Microsoft Foundry",
      "title": "Microsoft Foundry: Build Your First Agent",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "-B9pIyQfaSU",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Tutorial",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Design tool-calling agents, structured outputs, and memory in Foundry"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=-B9pIyQfaSU",
      "thumbnail_url": "https://i.ytimg.com/vi/-B9pIyQfaSU/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "agentic-ai-mcp"
    },
    {
      "id": 29,
      "module_id": 10,
      "track_slug": "artificial-intelligence",
      "topic": "Model Context Protocol (MCP) Official Series",
      "title": "MCP Live! Official Microsoft Developer Playlist",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "uydwDk91Y9Y",
      "playlist_id": "PLJ2a7YWJ3jxk",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Senior / Architect",
      "learning_objectives": [
        "Implement Model Context Protocol (MCP) servers, tools, and enterprise integrations"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLJ2a7YWJ3jxk",
      "thumbnail_url": "https://i.ytimg.com/vi/uydwDk91Y9Y/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "agentic-ai-mcp"
    },
    {
      "id": 30,
      "module_id": 10,
      "track_slug": "artificial-intelligence",
      "topic": "Hugging Face MCP Course",
      "title": "Model Context Protocol (MCP) Course Official Overview",
      "channel_name": "Hugging Face",
      "channel_classification": "official",
      "youtube_id": "sX5qrbDG-oY",
      "playlist_id": "PLo2EIpI_JMQsPJATwtcwi0Kw0io7Izloi",
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Course",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Connect MCP clients and servers across open-source and enterprise frameworks"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=sX5qrbDG-oY&list=PLo2EIpI_JMQsPJATwtcwi0Kw0io7Izloi",
      "thumbnail_url": "https://i.ytimg.com/vi/sX5qrbDG-oY/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "agentic-ai-mcp"
    },
    {
      "id": 31,
      "module_id": 11,
      "track_slug": "artificial-intelligence",
      "topic": "Agent Evaluation & Production Testing",
      "title": "Microsoft Foundry: Test Your Agent Before You Ship",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "OGe27KkS6dk",
      "playlist_id": "PLL0pPEqWIIfo",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Build automated CI/CD evaluation pipelines and LLMOps quality gates"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=OGe27KkS6dk",
      "thumbnail_url": "https://i.ytimg.com/vi/OGe27KkS6dk/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-architecture-llmops"
    },
    {
      "id": 32,
      "module_id": 11,
      "track_slug": "artificial-intelligence",
      "topic": "Securing AI, Agents & Purview Governance",
      "title": "Securing AI & Agents — Defender, Purview & Microsoft Security Playlist",
      "channel_name": "Microsoft Mechanics",
      "channel_classification": "official",
      "youtube_id": "0nNsOrKYxdM",
      "playlist_id": "PLU13h1w9qkhk",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Architect / Principal",
      "learning_objectives": [
        "Enforce AI governance, prompt injection defense, data privacy, and access control"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLU13h1w9qkhk",
      "thumbnail_url": "https://i.ytimg.com/vi/0nNsOrKYxdM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-architecture-llmops"
    },
    {
      "id": 33,
      "module_id": 11,
      "track_slug": "artificial-intelligence",
      "topic": "AI Gateways, Cost & Observability",
      "title": "Unity Gateway: AI Cost, Security & Observability in One Platform",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "CNwE8Sh8xbA",
      "playlist_id": "PLRZN7zj-DOIU",
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Centralize model routing, token rate limiting, and AI telemetry via an AI Gateway"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=CNwE8Sh8xbA&list=PLRZN7zj-DOIU",
      "thumbnail_url": "https://i.ytimg.com/vi/CNwE8Sh8xbA/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "ai-architecture-llmops"
    },
    {
      "id": 34,
      "module_id": 12,
      "track_slug": "forward-deployed-engineering",
      "topic": "Enterprise Modernization with Data & AI Agents",
      "title": "Azure Catalyst: Modernize Apps, Data & Infrastructure with AI Agents",
      "channel_name": "Microsoft Azure",
      "channel_classification": "official",
      "youtube_id": "sFkm6L1IpCw",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Principal / FDE",
      "learning_objectives": [
        "Bridge legacy enterprise .NET/Azure estates into modern Data & AI workflows"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=sFkm6L1IpCw",
      "thumbnail_url": "https://i.ytimg.com/vi/sFkm6L1IpCw/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-fundamentals"
    },
    {
      "id": 35,
      "module_id": 12,
      "track_slug": "forward-deployed-engineering",
      "topic": "FrontierX Technical Discovery & Architecture Series",
      "title": "FrontierX Official Engineering Playlist",
      "channel_name": "Microsoft Reactor",
      "channel_classification": "official",
      "youtube_id": "l6JXuwz0SpM",
      "playlist_id": "PLHBnuuYv4kLs",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Principal / FDE",
      "learning_objectives": [
        "Run customer-facing discovery and rapid technical feasibility assessments"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLHBnuuYv4kLs",
      "thumbnail_url": "https://i.ytimg.com/vi/l6JXuwz0SpM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-fundamentals"
    },
    {
      "id": 36,
      "module_id": 12,
      "track_slug": "forward-deployed-engineering",
      "topic": "Designing for Agentic Users",
      "title": "Your Next User Is an AI Agent",
      "channel_name": "Microsoft Reactor",
      "channel_classification": "official",
      "youtube_id": "q84vSzCcRUY",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Architect",
      "learning_objectives": [
        "Identify high-ROI customer automation workflows during discovery"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=q84vSzCcRUY",
      "thumbnail_url": "https://i.ytimg.com/vi/q84vSzCcRUY/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-fundamentals"
    },
    {
      "id": 37,
      "module_id": 13,
      "track_slug": "forward-deployed-engineering",
      "topic": "Resilient Enterprise Cloud Architecture",
      "title": "Build Resilient Azure Workloads from Design to Recovery",
      "channel_name": "Microsoft Azure",
      "channel_classification": "official",
      "youtube_id": "_5oq9UJNVtE",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Principal / Advisor",
      "learning_objectives": [
        "Translate business SLAs, RPO/RTO, and NFRs into resilient Azure architectures"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=_5oq9UJNVtE",
      "thumbnail_url": "https://i.ytimg.com/vi/_5oq9UJNVtE/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "solution-architecture-consulting"
    },
    {
      "id": 38,
      "module_id": 13,
      "track_slug": "forward-deployed-engineering",
      "topic": "Executive Data & AI Architecture Insights",
      "title": "Executive Architecture Insights Official Playlist",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "MBBtmIDdNkE",
      "playlist_id": "PLzxH2HZzNBuvW-WUb_ONqhmUwZh6zj0Ih",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Principal / Advisor",
      "learning_objectives": [
        "Prepare executive proposals, build-vs-buy TCO cases, and customer workshops"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLzxH2HZzNBuvW-WUb_ONqhmUwZh6zj0Ih",
      "thumbnail_url": "https://i.ytimg.com/vi/MBBtmIDdNkE/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "solution-architecture-consulting"
    },
    {
      "id": 39,
      "module_id": 13,
      "track_slug": "forward-deployed-engineering",
      "topic": "Executive Data + AI Case Studies",
      "title": "How Enterprise Teams Move Insights into Production | Data + AI Executive Series",
      "channel_name": "Databricks",
      "channel_classification": "official",
      "youtube_id": "Yd29-bdoXQM",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Executive Series",
      "published_date": "2026",
      "difficulty": "Advisor",
      "learning_objectives": [
        "Communicate measurable business outcomes and architecture trade-offs to executives"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=Yd29-bdoXQM",
      "thumbnail_url": "https://i.ytimg.com/vi/Yd29-bdoXQM/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "solution-architecture-consulting"
    },
    {
      "id": 40,
      "module_id": 14,
      "track_slug": "forward-deployed-engineering",
      "topic": "AI App Development Workspace & Integration",
      "title": "Azure HorizonDB + VS Code: Your AI App Development Workspace",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "6xNqWkvILMQ",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Senior / Principal",
      "learning_objectives": [
        "Rapidly prototype and deploy enterprise Python/API services connected to cloud databases"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=6xNqWkvILMQ",
      "thumbnail_url": "https://i.ytimg.com/vi/6xNqWkvILMQ/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-engineering-implementation"
    },
    {
      "id": 41,
      "module_id": 14,
      "track_slug": "forward-deployed-engineering",
      "topic": "GitHub Copilot & Production Engineering Workflows",
      "title": "GitHub Copilot Dev Days Official Playlist",
      "channel_name": "GitHub",
      "channel_classification": "official",
      "youtube_id": "c2QeGuWPnSw",
      "playlist_id": "PL0lo9MOBetEGEAvoSZiPwZ7FqVEQcJWrM",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Senior",
      "learning_objectives": [
        "Accelerate PoC-to-MVP delivery, CI/CD, and testing with GitHub Copilot workflows"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PL0lo9MOBetEGEAvoSZiPwZ7FqVEQcJWrM",
      "thumbnail_url": "https://i.ytimg.com/vi/c2QeGuWPnSw/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-engineering-implementation"
    },
    {
      "id": 42,
      "module_id": 14,
      "track_slug": "forward-deployed-engineering",
      "topic": "Agentic Workflows in Production Engineering",
      "title": "The Factory Mindset: Agentic Workflows in Production",
      "channel_name": "GitHub",
      "channel_classification": "official",
      "youtube_id": "TYhsC-S-Fx0",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Session",
      "published_date": "2026",
      "difficulty": "Senior / Principal",
      "learning_objectives": [
        "Ship reliable containerized services with automated CI/CD and observability"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=TYhsC-S-Fx0",
      "thumbnail_url": "https://i.ytimg.com/vi/TYhsC-S-Fx0/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "fde-engineering-implementation"
    },
    {
      "id": 43,
      "module_id": 15,
      "track_slug": "forward-deployed-engineering",
      "topic": "Enterprise Identity, Access & Production Readiness",
      "title": "Identity & Access with Microsoft Entra — ID, Access & Agent Identity",
      "channel_name": "Microsoft Mechanics",
      "channel_classification": "official",
      "youtube_id": "otxp_KIqU4Y",
      "playlist_id": "PLZDsUsqHaHWw",
      "is_playlist": false,
      "role_in_module": "primary",
      "duration": "Official Deep Dive",
      "published_date": "2026",
      "difficulty": "Principal / Advisor",
      "learning_objectives": [
        "Pass customer InfoSec & Production Readiness Reviews (PRR) with Entra ID & Managed Identity"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=otxp_KIqU4Y",
      "thumbnail_url": "https://i.ytimg.com/vi/otxp_KIqU4Y/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "customer-delivery-advisory"
    },
    {
      "id": 44,
      "module_id": 15,
      "track_slug": "forward-deployed-engineering",
      "topic": "Path to Production & Customer Delivery Series",
      "title": "Path to Production for Agents Official Playlist",
      "channel_name": "Microsoft Developer",
      "channel_classification": "official",
      "youtube_id": "VZPAjGP3EH0",
      "playlist_id": "PLL0pPEqWIIfo",
      "is_playlist": true,
      "role_in_module": "playlist",
      "duration": "Official Playlist",
      "published_date": "2026",
      "difficulty": "Principal / Advisor",
      "learning_objectives": [
        "Guide customer pilots through PRR, governance, handover, and enterprise adoption"
      ],
      "youtube_url": "https://www.youtube.com/playlist?list=PLL0pPEqWIIfo",
      "thumbnail_url": "https://i.ytimg.com/vi/VZPAjGP3EH0/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "customer-delivery-advisory"
    },
    {
      "id": 45,
      "module_id": 15,
      "track_slug": "forward-deployed-engineering",
      "topic": "Enterprise Customer Adoption & Delivery",
      "title": "Trusted Data, Real Impact: Enterprise Customer Delivery Journey",
      "channel_name": "Microsoft Fabric",
      "channel_classification": "official",
      "youtube_id": "lNOQSTN1Oxc",
      "playlist_id": null,
      "is_playlist": false,
      "role_in_module": "supplemental",
      "duration": "Official Customer Story",
      "published_date": "2026",
      "difficulty": "Advisor",
      "learning_objectives": [
        "Structure customer onboarding, success KPIs, and long-term technical handover"
      ],
      "youtube_url": "https://www.youtube.com/watch?v=lNOQSTN1Oxc",
      "thumbnail_url": "https://i.ytimg.com/vi/lNOQSTN1Oxc/hqdefault.jpg",
      "embeddable": true,
      "watch_progress": 0,
      "watched_seconds": 0,
      "is_completed": false,
      "is_bookmarked": false,
      "source": "curated",
      "module_slug": "customer-delivery-advisory"
    }
  ],
  "approvedSources": [
    {
      "id": 29,
      "name": "Hugging Face Docs",
      "domain": "huggingface.co",
      "base_url": "https://huggingface.co/docs/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 28,
      "name": "Hugging Face Learn",
      "domain": "huggingface.co",
      "base_url": "https://huggingface.co/learn",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 30,
      "name": "LangChain Documentation",
      "domain": "docs.langchain.com",
      "base_url": "https://docs.langchain.com/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 31,
      "name": "Model Context Protocol (MCP)",
      "domain": "modelcontextprotocol.io",
      "base_url": "https://modelcontextprotocol.io/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 27,
      "name": "OpenAI Agents SDK Python",
      "domain": "openai.github.io",
      "base_url": "https://openai.github.io/openai-agents-python/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 34,
      "name": "OpenAI GitHub",
      "domain": "github.com",
      "base_url": "https://github.com/openai",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 26,
      "name": "OpenAI Platform Docs",
      "domain": "platform.openai.com",
      "base_url": "https://platform.openai.com/docs/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 32,
      "name": "PyTorch Docs",
      "domain": "pytorch.org",
      "base_url": "https://pytorch.org/docs/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 33,
      "name": "TensorFlow",
      "domain": "www.tensorflow.org",
      "base_url": "https://www.tensorflow.org/",
      "category": "Artificial Intelligence",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 19,
      "name": "Apache Airflow Documentation",
      "domain": "airflow.apache.org",
      "base_url": "https://airflow.apache.org/docs/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 20,
      "name": "Apache Iceberg",
      "domain": "iceberg.apache.org",
      "base_url": "https://iceberg.apache.org/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 18,
      "name": "Apache Kafka",
      "domain": "kafka.apache.org",
      "base_url": "https://kafka.apache.org/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 16,
      "name": "Apache Spark Documentation",
      "domain": "spark.apache.org",
      "base_url": "https://spark.apache.org/docs/latest/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 15,
      "name": "Databricks Documentation",
      "domain": "docs.databricks.com",
      "base_url": "https://docs.databricks.com/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 17,
      "name": "Delta Lake Documentation",
      "domain": "docs.delta.io",
      "base_url": "https://docs.delta.io/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 25,
      "name": "NumPy Documentation",
      "domain": "numpy.org",
      "base_url": "https://numpy.org/doc/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 24,
      "name": "Pandas Documentation",
      "domain": "pandas.pydata.org",
      "base_url": "https://pandas.pydata.org/docs/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 23,
      "name": "Python Official Docs",
      "domain": "docs.python.org",
      "base_url": "https://docs.python.org/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 22,
      "name": "Snowflake Documentation",
      "domain": "docs.snowflake.com",
      "base_url": "https://docs.snowflake.com/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 21,
      "name": "dbt Documentation",
      "domain": "docs.getdbt.com",
      "base_url": "https://docs.getdbt.com/",
      "category": "Data Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 39,
      "name": "Azure DevOps Docs",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/azure/devops/",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 37,
      "name": "Docker Documentation",
      "domain": "docs.docker.com",
      "base_url": "https://docs.docker.com/",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 35,
      "name": "FastAPI Official Docs",
      "domain": "fastapi.tiangolo.com",
      "base_url": "https://fastapi.tiangolo.com/",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 36,
      "name": "GitHub Documentation",
      "domain": "docs.github.com",
      "base_url": "https://docs.github.com/",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 38,
      "name": "HashiCorp Terraform Docs",
      "domain": "developer.hashicorp.com",
      "base_url": "https://developer.hashicorp.com/terraform",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 40,
      "name": "OpenTelemetry Docs",
      "domain": "opentelemetry.io",
      "base_url": "https://opentelemetry.io/docs/",
      "category": "Engineering",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 4,
      "name": "Azure Architecture Center",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/azure/architecture/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 5,
      "name": "Azure Data Factory Docs",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/azure/data-factory/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 13,
      "name": "Azure GitHub",
      "domain": "github.com",
      "base_url": "https://github.com/Azure",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 6,
      "name": "Azure Storage & ADLS Gen2 Docs",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/azure/storage/blobs/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 7,
      "name": "Azure Synapse Analytics Docs",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/azure/synapse-analytics/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 9,
      "name": "Microsoft Azure Portal & Product Hub",
      "domain": "azure.microsoft.com",
      "base_url": "https://azure.microsoft.com/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 3,
      "name": "Microsoft Credentials",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/credentials/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 10,
      "name": "Microsoft Developer",
      "domain": "developer.microsoft.com",
      "base_url": "https://developer.microsoft.com/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 8,
      "name": "Microsoft Fabric Docs",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/fabric/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 14,
      "name": "Microsoft GitHub",
      "domain": "github.com",
      "base_url": "https://github.com/microsoft",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 1,
      "name": "Microsoft Learn",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 2,
      "name": "Microsoft Learn Shows",
      "domain": "learn.microsoft.com",
      "base_url": "https://learn.microsoft.com/shows/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 12,
      "name": "Microsoft Learning GitHub",
      "domain": "github.com",
      "base_url": "https://github.com/MicrosoftLearning",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    },
    {
      "id": 11,
      "name": "Microsoft Tech Community",
      "domain": "techcommunity.microsoft.com",
      "base_url": "https://techcommunity.microsoft.com/",
      "category": "Microsoft",
      "classification": "official",
      "is_enabled": true,
      "robots_checked_at": "Pending",
      "notes": ""
    }
  ],
  "resources": [
    {
      "id": 1,
      "title": "Azure Data Architecture Guide — Analytics & Lakehouse",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/architecture/data-guide/",
      "description": "Comprehensive enterprise architectural guidance covering OLTP vs OLAP, data pipelines, lakes, warehouses, and technology selection on Azure.",
      "topic": "Data Engineering Architecture",
      "track_slug": "data-engineering",
      "difficulty": "Architect",
      "estimated_duration": "90 min",
      "publication_date": "2025",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-900 / AZ-305",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 2,
      "title": "Azure Data Factory Documentation & Metadata-Driven Copy Guide",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/data-factory/",
      "description": "Official documentation for ADF pipelines, Self-Hosted Integration Runtimes, mapping data flows, incremental watermarks, and CI/CD.",
      "topic": "Azure Data Factory",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "120 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 3,
      "title": "Azure Data Lake Storage Gen2 & Hierarchical Namespace Guide",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/storage/blobs/data-lake-storage-introduction",
      "description": "Architecture, ABFS driver, RBAC vs POSIX ACLs, and performance best practices for enterprise ADLS Gen2 lakes.",
      "topic": "ADLS Gen2",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate",
      "estimated_duration": "60 min",
      "publication_date": "2025",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700 / AZ-305",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 4,
      "title": "Microsoft Fabric Official Documentation & End-to-End Architecture",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/fabric/",
      "description": "Official guide to OneLake, Shortcuts, Fabric Lakehouse, Warehouse, Data Factory, Real-Time Intelligence, and Direct Lake.",
      "topic": "Microsoft Fabric",
      "track_slug": "data-engineering",
      "difficulty": "Senior / Architect",
      "estimated_duration": "120 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700 / DP-600",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 5,
      "title": "Azure Synapse Analytics Documentation (Legacy & Migration Context)",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/synapse-analytics/",
      "description": "Reference documentation for existing Azure Synapse workspaces and migration planning toward Microsoft Fabric.",
      "topic": "Azure Synapse Analytics",
      "track_slug": "data-engineering",
      "difficulty": "Architect",
      "estimated_duration": "45 min",
      "publication_date": "2025",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-203 (Retired)",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 6,
      "title": "Databricks Lakehouse, Unity Catalog & Delta Lake Documentation",
      "publisher": "Databricks",
      "official_url": "https://docs.databricks.com/",
      "description": "Official technical reference for PySpark, Delta tables, Liquid Clustering, Structured Streaming, Workflows, and Unity Catalog.",
      "topic": "Azure Databricks & Spark",
      "track_slug": "data-engineering",
      "difficulty": "Senior",
      "estimated_duration": "120 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Databricks Data Engineer Associate",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 7,
      "title": "Apache Spark Latest Official Programming Guide",
      "publisher": "Apache Software Foundation",
      "official_url": "https://spark.apache.org/docs/latest/",
      "description": "Spark SQL, DataFrames, Catalyst optimizer, Structured Streaming, and cluster tuning specifications.",
      "topic": "Apache Spark",
      "track_slug": "data-engineering",
      "difficulty": "Senior",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Databricks Data Engineer Professional",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 8,
      "title": "Delta Lake Open Protocol & ACID Table Specification",
      "publisher": "Delta Lake / Linux Foundation",
      "official_url": "https://docs.delta.io/",
      "description": "Transaction log internals, time travel, MERGE upserts, and open lakehouse storage guarantees.",
      "topic": "Delta Lake",
      "track_slug": "data-engineering",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2025",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Databricks Data Engineer Associate",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 9,
      "title": "dbt Documentation — Modular Analytics Engineering & Testing",
      "publisher": "dbt Labs",
      "official_url": "https://docs.getdbt.com/",
      "description": "SQL models, incremental materializations, snapshots (SCD2), data tests, and lineage documentation.",
      "topic": "dbt",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "75 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 10,
      "title": "Snowflake Documentation — Cloud Data Platform & Iceberg Tables",
      "publisher": "Snowflake",
      "official_url": "https://docs.snowflake.com/",
      "description": "Architecture, virtual warehouses, Snowpipe, Dynamic Tables, and Apache Iceberg integration.",
      "topic": "Snowflake",
      "track_slug": "data-engineering",
      "difficulty": "Senior",
      "estimated_duration": "75 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Architecture Advisory",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 11,
      "title": "Apache Kafka Official Documentation",
      "publisher": "Apache Software Foundation",
      "official_url": "https://kafka.apache.org/",
      "description": "Distributed event streaming topics, partitions, consumer groups, KRaft architecture, and Kafka Connect.",
      "topic": "Apache Kafka",
      "track_slug": "data-engineering",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Architecture Advisory",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 12,
      "title": "Apache Airflow Documentation",
      "publisher": "Apache Software Foundation",
      "official_url": "https://airflow.apache.org/docs/",
      "description": "Programmatic Python DAG orchestration, TaskFlow API, sensors, and multi-cloud scheduling.",
      "topic": "Apache Airflow",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Architecture Advisory",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 13,
      "title": "Apache Iceberg Table Format Specification",
      "publisher": "Apache Software Foundation",
      "official_url": "https://iceberg.apache.org/",
      "description": "Open table format for huge analytic datasets supporting schema evolution, hidden partitioning, and multi-engine interoperability.",
      "topic": "Apache Iceberg",
      "track_slug": "data-engineering",
      "difficulty": "Architect",
      "estimated_duration": "45 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Architecture Advisory",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 14,
      "title": "Pandas & NumPy Official User Guides",
      "publisher": "PyData / NumFOCUS",
      "official_url": "https://pandas.pydata.org/docs/",
      "description": "Vectorized tabular transformations, time-series resampling, and PyArrow-backed DataFrame workflows.",
      "topic": "Python for Data Engineering",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 15,
      "title": "Microsoft Foundry Documentation (formerly Azure AI Foundry / Studio)",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/ai-foundry/",
      "description": "Official Microsoft Foundry platform documentation for Model Catalog, Agent Service, Evaluations, Content Safety, and Observability.",
      "topic": "Microsoft Foundry & Azure AI",
      "track_slug": "artificial-intelligence",
      "difficulty": "Architect",
      "estimated_duration": "120 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-103 / AI-901",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 16,
      "title": "Azure AI Search — Hybrid Search, Vector & Semantic Ranking",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/search/",
      "description": "Official reference for vector indexing, BM25 + vector hybrid queries, semantic reranking, and permission-aware RAG security filters.",
      "topic": "Retrieval-Augmented Generation (RAG)",
      "track_slug": "artificial-intelligence",
      "difficulty": "Senior",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-103",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 17,
      "title": "OpenAI Platform Documentation — Responses, Tools & Structured Outputs",
      "publisher": "OpenAI",
      "official_url": "https://platform.openai.com/docs/",
      "description": "Official guides for embeddings, function calling, structured JSON outputs, prompt caching, evals, and model selection.",
      "topic": "LLM & Prompt Engineering",
      "track_slug": "artificial-intelligence",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-103",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 18,
      "title": "OpenAI Agents SDK for Python Documentation",
      "publisher": "OpenAI",
      "official_url": "https://openai.github.io/openai-agents-python/",
      "description": "Official Python SDK reference for lightweight multi-agent handoffs, guardrails, sessions, MCP tools, and tracing.",
      "topic": "Agentic AI",
      "track_slug": "artificial-intelligence",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-103",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 19,
      "title": "Model Context Protocol (MCP) Official Specification",
      "publisher": "Model Context Protocol",
      "official_url": "https://modelcontextprotocol.io/",
      "description": "Open standard specification, Python/TS SDKs, and architecture guides for building MCP servers, tools, and resources.",
      "topic": "Model Context Protocol (MCP)",
      "track_slug": "artificial-intelligence",
      "difficulty": "Senior / Architect",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-103 / AI-200",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 20,
      "title": "LangChain & LangGraph Official Documentation",
      "publisher": "LangChain",
      "official_url": "https://docs.langchain.com/",
      "description": "Stateful multi-agent orchestration, durable execution, human-in-the-loop interrupts, and LangSmith evaluation tracing.",
      "topic": "Agentic AI & LangGraph",
      "track_slug": "artificial-intelligence",
      "difficulty": "Senior",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "Databricks Generative AI Engineer Associate",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 21,
      "title": "Hugging Face Learn — NLP, LLM & Agents Courses",
      "publisher": "Hugging Face",
      "official_url": "https://huggingface.co/learn",
      "description": "Hands-on official courses covering Transformers, embeddings, fine-tuning, and open-weights AI Agents.",
      "topic": "AI & Transformers",
      "track_slug": "artificial-intelligence",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "120 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-901",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 22,
      "title": "PyTorch Official Documentation",
      "publisher": "PyTorch / Linux Foundation",
      "official_url": "https://pytorch.org/docs/",
      "description": "Deep learning tensor operations, transformer modules, and inference optimization fundamentals.",
      "topic": "Deep Learning Foundations",
      "track_slug": "artificial-intelligence",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-300",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 23,
      "title": "FastAPI Official Documentation — Async APIs, Pydantic & Security",
      "publisher": "FastAPI",
      "official_url": "https://fastapi.tiangolo.com/",
      "description": "Official guide to building high-performance Python REST services, OAuth2/JWT auth, dependency injection, and OpenAPI specs.",
      "topic": "FastAPI & Enterprise Integration",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-200",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 24,
      "title": "Docker Official Documentation — Multi-Stage Builds & Compose",
      "publisher": "Docker",
      "official_url": "https://docs.docker.com/",
      "description": "Container best practices, slim non-root Python images, networking, and local multi-service development.",
      "topic": "Docker & Cloud Deployment",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Intermediate",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AZ-305 / AI-200",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 25,
      "title": "HashiCorp Terraform Documentation — Azure Provider & State",
      "publisher": "HashiCorp",
      "official_url": "https://developer.hashicorp.com/terraform",
      "description": "Infrastructure-as-Code modules, remote Azure backend state locking, and enterprise landing zone provisioning.",
      "topic": "Terraform Fundamentals",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Senior",
      "estimated_duration": "75 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AZ-305",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 26,
      "title": "Azure DevOps & GitHub Actions Enterprise CI/CD Docs",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/devops/",
      "description": "YAML pipelines, deployment environments, approval gates, and artifact security scanning for enterprise delivery.",
      "topic": "CI/CD & Azure DevOps",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "GH-300 / AZ-305",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 27,
      "title": "OpenTelemetry Official Documentation — Distributed Tracing & GenAI Semantics",
      "publisher": "OpenTelemetry / CNCF",
      "official_url": "https://opentelemetry.io/docs/",
      "description": "Vendor-neutral observability traces, metrics, and logs for FastAPI, agents, and distributed data pipelines.",
      "topic": "Monitoring & Observability",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Senior",
      "estimated_duration": "60 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AI-300 / AZ-305",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 28,
      "title": "Microsoft Cloud Adoption Framework — AI & Data Landing Zones",
      "publisher": "Microsoft Learn",
      "official_url": "https://learn.microsoft.com/azure/cloud-adoption-framework/",
      "description": "Enterprise governance, PRR checklists, stakeholder alignment, and adoption playbooks for customer engagements.",
      "topic": "Solution Architecture & Advisory",
      "track_slug": "forward-deployed-engineering",
      "difficulty": "Principal / Advisor",
      "estimated_duration": "90 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "AZ-305 / AB-731",
      "classification": "official",
      "is_bookmarked": false
    },
    {
      "id": 29,
      "title": "DataTalksClub Open Data & LLM Engineering Zoomcamp Repositories",
      "publisher": "DataTalksClub",
      "official_url": "https://github.com/DataTalksClub/data-engineering-zoomcamp",
      "description": "Community open-source hands-on repository covering Docker, Terraform, Spark, Kafka, dbt, and real-world projects.",
      "topic": "Hands-On Data Engineering Labs",
      "track_slug": "data-engineering",
      "difficulty": "Intermediate / Senior",
      "estimated_duration": "180 min",
      "publication_date": "2026",
      "last_verified_date": "2026-12-01",
      "http_status": null,
      "related_certification": "DP-700",
      "classification": "community",
      "is_bookmarked": false
    }
  ],
  "certifications": [
    {
      "id": 1,
      "code": "DP-700",
      "name": "Microsoft Certified: Fabric Data Engineer Associate (Exam DP-700)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active flagship Microsoft Data Engineering certification; official replacement for retired DP-203.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/dp-700/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/dp-700",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/practice/assessment?assessment-type=practice",
      "skills_measured": [
        {
          "name": "Implement and manage an analytics solution (OneLake, security, CI/CD, governance)",
          "weight": "30-35%",
          "completed": false
        },
        {
          "name": "Ingest and transform data (Fabric Data Factory, PySpark, SQL, Eventstreams, KQL)",
          "weight": "30-35%",
          "completed": false
        },
        {
          "name": "Monitor and optimize an analytics solution (Spark tuning, warehouse performance)",
          "weight": "30-35%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Get started with Microsoft Fabric & OneLake",
          "url": "https://learn.microsoft.com/fabric/get-started/microsoft-fabric-overview"
        },
        {
          "title": "Implement a Lakehouse with Microsoft Fabric",
          "url": "https://learn.microsoft.com/fabric/data-engineering/lakehouse-overview"
        },
        {
          "title": "Real-Time Intelligence & Eventstreams",
          "url": "https://learn.microsoft.com/fabric/real-time-intelligence/overview"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Microsoft Fabric: Get Certified (DP-600 / DP-700)",
          "playlist_id": "PLEa14A68tLhk",
          "url": "https://www.youtube.com/playlist?list=PLEa14A68tLhk",
          "channel": "Microsoft Fabric"
        },
        {
          "title": "Workshop Wednesdays: Fabric Ingestion & Pipelines",
          "playlist_id": "PLzxH2HZzNBuuPbblwb0Bn2-AxJ6JiWNwF",
          "url": "https://www.youtube.com/playlist?list=PLzxH2HZzNBuuPbblwb0Bn2-AxJ6JiWNwF",
          "channel": "Microsoft Fabric"
        }
      ],
      "practical_labs": [
        {
          "title": "Build a Medallion Lakehouse in Fabric OneLake with PySpark & Shortcuts",
          "description": "Ingest Bronze JSON, clean to Silver Delta, expose Gold via Direct Lake.",
          "url": "https://learn.microsoft.com/fabric/data-engineering/tutorial-lakehouse-introduction"
        }
      ],
      "related_days": [
        4,
        5,
        6,
        11,
        12,
        14
      ],
      "progress_pct": 0
    },
    {
      "id": 2,
      "code": "DP-600",
      "name": "Microsoft Certified: Fabric Analytics Engineer Associate (Exam DP-600)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active certification bridging Fabric Lakehouses/Warehouses to Direct Lake Power BI semantic models.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/dp-600/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/dp-600",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/practice/assessment?assessment-type=practice",
      "skills_measured": [
        {
          "name": "Maintain a data analytics solution (Security, lifecycle, Purview governance)",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Prepare data (Dataflows, notebooks, T-SQL transformations)",
          "weight": "45-50%",
          "completed": false
        },
        {
          "name": "Implement and manage semantic models (Direct Lake, DAX, star schemas)",
          "weight": "25-30%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Fabric Data Warehouse & T-SQL Analytics",
          "url": "https://learn.microsoft.com/fabric/data-warehouse/data-warehousing"
        },
        {
          "title": "Direct Lake Semantic Models Overview",
          "url": "https://learn.microsoft.com/fabric/get-started/direct-lake-overview"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Get Started with Microsoft Fabric",
          "playlist_id": "PLPaNVDMhUXGZIQdiVnZb3_IXSNXVGCrsC",
          "url": "https://www.youtube.com/playlist?list=PLPaNVDMhUXGZIQdiVnZb3_IXSNXVGCrsC",
          "channel": "Guy in a Cube"
        },
        {
          "title": "Power BI & Data Modeling",
          "playlist_id": "PLv2BtOtLblH13vCbf99BptWWk-EWx7QQG",
          "url": "https://www.youtube.com/playlist?list=PLv2BtOtLblH13vCbf99BptWWk-EWx7QQG",
          "channel": "Guy in a Cube"
        }
      ],
      "practical_labs": [
        {
          "title": "Design Star Schema & Direct Lake Model in Fabric",
          "description": "Connect Gold Delta tables to Power BI Direct Lake.",
          "url": "https://learn.microsoft.com/fabric/get-started/direct-lake-overview"
        }
      ],
      "related_days": [
        3,
        11,
        12,
        14
      ],
      "progress_pct": 0
    },
    {
      "id": 3,
      "code": "DP-900",
      "name": "Microsoft Certified: Azure Data Fundamentals (Exam DP-900)",
      "provider": "Microsoft",
      "role_level": "Fundamentals",
      "status": "active",
      "status_note": "Active non-expiring fundamentals credential validating core relational, non-relational, and analytical concepts.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/dp-900/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/dp-900",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/practice/assessment?assessment-type=practice",
      "skills_measured": [
        {
          "name": "Describe core data concepts (OLTP, OLAP, batch, streaming)",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Identify considerations for relational data on Azure",
          "weight": "20-25%",
          "completed": false
        },
        {
          "name": "Describe considerations for working with non-relational data on Azure",
          "weight": "15-20%",
          "completed": false
        },
        {
          "name": "Describe an analytics workload on Azure",
          "weight": "25-30%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Explore core data concepts",
          "url": "https://learn.microsoft.com/azure/architecture/data-guide/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Microsoft Azure Master Class",
          "playlist_id": "PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "url": "https://www.youtube.com/playlist?list=PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "channel": "John Savill's Technical Training"
        }
      ],
      "practical_labs": [
        {
          "title": "Provision Azure SQL & ADLS Gen2 Storage Explorer Lab",
          "description": "Compare OLTP vs ADLS Gen2 HNS.",
          "url": "https://learn.microsoft.com/azure/storage/blobs/data-lake-storage-introduction"
        }
      ],
      "related_days": [
        1,
        3,
        4
      ],
      "progress_pct": 0
    },
    {
      "id": 4,
      "code": "DP-203",
      "name": "Data Engineering on Microsoft Azure (Exam DP-203)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "retired",
      "status_note": "RETIRED on March 31, 2025. Replaced by DP-700 (Fabric Data Engineer Associate). Use ADF/ADLS/Databricks concepts for historical & PaaS migration reference only.",
      "replacement_code": "DP-700",
      "retirement_date": "2025-03-31",
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/dp-203/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/dp-203",
      "practice_assessment_url": "",
      "skills_measured": [
        {
          "name": "[Historical] Design and implement data storage (ADLS Gen2, Synapse, Delta)",
          "weight": "15-20%",
          "completed": false
        },
        {
          "name": "[Historical] Develop data processing (ADF, Databricks, Spark, Stream Analytics)",
          "weight": "40-45%",
          "completed": false
        },
        {
          "name": "[Historical] Secure, monitor, and optimize storage and pipelines",
          "weight": "35-40%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Azure Data Factory Historical Reference",
          "url": "https://learn.microsoft.com/azure/data-factory/"
        },
        {
          "title": "Azure Synapse Analytics Reference",
          "url": "https://learn.microsoft.com/azure/synapse-analytics/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Azure Master Class (Storage & Synapse Context)",
          "playlist_id": "PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "url": "https://www.youtube.com/playlist?list=PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "channel": "John Savill's Technical Training"
        }
      ],
      "practical_labs": [
        {
          "title": "Historical PaaS Lab: ADF Metadata Copy to ADLS Gen2 + Databricks",
          "description": "Essential for maintaining legacy Azure PaaS customer estates.",
          "url": "https://learn.microsoft.com/azure/data-factory/"
        }
      ],
      "related_days": [
        4,
        5,
        6,
        8,
        9
      ],
      "progress_pct": 0
    },
    {
      "id": 5,
      "code": "AI-901",
      "name": "Microsoft Certified: Azure AI Fundamentals (Exam AI-901)",
      "provider": "Microsoft",
      "role_level": "Fundamentals",
      "status": "active",
      "status_note": "Active updated AI Fundamentals exam replacing retired AI-900 (retired June 30, 2026). Covers modern GenAI, Responsible AI, and Microsoft Foundry basics.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/ai-901/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/ai-901",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/",
      "skills_measured": [
        {
          "name": "Describe AI workloads, Responsible AI principles, and governance",
          "weight": "20-25%",
          "completed": false
        },
        {
          "name": "Describe fundamental principles of Machine Learning & NLP",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Describe Generative AI & Microsoft Foundry capabilities",
          "weight": "30-35%",
          "completed": false
        },
        {
          "name": "Describe Computer Vision & Document Intelligence workloads",
          "weight": "15-20%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Introduction to Microsoft Foundry",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Azure OpenAI & Microsoft Foundry Official Playlist",
          "playlist_id": "PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "url": "https://www.youtube.com/playlist?list=PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "channel": "Microsoft"
        }
      ],
      "practical_labs": [
        {
          "title": "Deploy First Chat & Content Safety Filter in Microsoft Foundry",
          "description": "Explore Model Catalog and Responsible AI filters.",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "related_days": [
        15,
        16,
        21
      ],
      "progress_pct": 0
    },
    {
      "id": 6,
      "code": "AI-900",
      "name": "Microsoft Azure AI Fundamentals (Exam AI-900)",
      "provider": "Microsoft",
      "role_level": "Fundamentals",
      "status": "retired",
      "status_note": "RETIRED on June 30, 2026. Replaced by AI-901. Retained strictly as a historical reference.",
      "replacement_code": "AI-901",
      "retirement_date": "2026-06-30",
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/ai-900/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/ai-900",
      "practice_assessment_url": "",
      "skills_measured": [
        {
          "name": "[Historical] Fundamental AI workloads & Azure AI Services",
          "weight": "100%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Transition to AI-901 Guide",
          "url": "https://learn.microsoft.com/en-us/credentials/exams/ai-901/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Azure OpenAI Playlist",
          "playlist_id": "PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "url": "https://www.youtube.com/playlist?list=PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "channel": "Microsoft"
        }
      ],
      "practical_labs": [],
      "related_days": [
        15
      ],
      "progress_pct": 0
    },
    {
      "id": 7,
      "code": "AI-103",
      "name": "Microsoft Certified: Azure AI Apps and Agents Developer Associate (Exam AI-103)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active flagship developer credential for Microsoft Foundry, RAG, and Agentic AI; official replacement for retired AI-102.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/ai-103/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/ai-103",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "skills_measured": [
        {
          "name": "Plan and manage Microsoft Foundry solutions, security & observability",
          "weight": "20-25%",
          "completed": false
        },
        {
          "name": "Develop Generative AI & RAG applications (Azure AI Search, Document Intelligence)",
          "weight": "35-40%",
          "completed": false
        },
        {
          "name": "Develop AI Agents with Foundry Agent Service, MCP & multi-agent orchestration",
          "weight": "35-40%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Build RAG & Agents in Microsoft Foundry",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        },
        {
          "title": "Azure AI Search Vector & Hybrid Retrieval",
          "url": "https://learn.microsoft.com/azure/search/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Microsoft Foundry — Build AI Apps & Agents",
          "playlist_id": "PLddYLT18-Pw8",
          "url": "https://www.youtube.com/playlist?list=PLddYLT18-Pw8",
          "channel": "Microsoft Mechanics"
        },
        {
          "title": "MCP Live! Model Context Protocol Series",
          "playlist_id": "PLJ2a7YWJ3jxk",
          "url": "https://www.youtube.com/playlist?list=PLJ2a7YWJ3jxk",
          "channel": "Microsoft Developer"
        }
      ],
      "practical_labs": [
        {
          "title": "Build Permission-Aware Hybrid RAG + Foundry Agent with MCP Tools",
          "description": "End-to-end enterprise knowledge & action agent.",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "related_days": [
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        24,
        25
      ],
      "progress_pct": 0
    },
    {
      "id": 8,
      "code": "AI-102",
      "name": "Designing and Implementing a Microsoft Azure AI Solution (Exam AI-102)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "retired",
      "status_note": "RETIRED on June 30, 2026. Replaced by AI-103 (Azure AI Apps and Agents Developer Associate). Retained as historical curriculum mapping.",
      "replacement_code": "AI-103",
      "retirement_date": "2026-06-30",
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/ai-102/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/ai-102",
      "practice_assessment_url": "",
      "skills_measured": [
        {
          "name": "[Historical] Plan and manage Azure AI solutions & Content Safety",
          "weight": "20-25%",
          "completed": false
        },
        {
          "name": "[Historical] Implement NLP, Knowledge Mining & Generative AI solutions",
          "weight": "75-80%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Successor Exam: AI-103",
          "url": "https://learn.microsoft.com/en-us/credentials/exams/ai-103/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Generative AI on Azure Cloud",
          "playlist_id": "PLZoTAELRMXVM9VbAx5I2VvloTtYmlApe3",
          "url": "https://www.youtube.com/playlist?list=PLZoTAELRMXVM9VbAx5I2VvloTtYmlApe3",
          "channel": "Krish Naik"
        }
      ],
      "practical_labs": [],
      "related_days": [
        16,
        17
      ],
      "progress_pct": 0
    },
    {
      "id": 9,
      "code": "AI-200",
      "name": "Microsoft Certified: Azure AI Cloud Developer Associate (Exam AI-200)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active cloud developer certification replacing retired AZ-204; blends Azure serverless/container apps, Entra auth, and AI/MCP integration.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "skills_measured": [
        {
          "name": "Develop containerized & serverless AI cloud services (Container Apps, Functions, FastAPI)",
          "weight": "30-35%",
          "completed": false
        },
        {
          "name": "Implement Entra ID authentication, Managed Identity & AI Gateway security",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Integrate Foundry APIs, MCP servers & OpenTelemetry monitoring",
          "weight": "35-40%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Azure Container Apps & OpenTelemetry Docs",
          "url": "https://learn.microsoft.com/azure/container-apps/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Microsoft Azure Master Class",
          "playlist_id": "PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "url": "https://www.youtube.com/playlist?list=PLlVtbbG169nGccbp8VSpAozu3w9xSQJoY",
          "channel": "John Savill's Technical Training"
        }
      ],
      "practical_labs": [
        {
          "title": "Deploy FastAPI + MCP Server on Azure Container Apps with Managed Identity",
          "description": "FDE production cloud deployment lab.",
          "url": "https://fastapi.tiangolo.com/"
        }
      ],
      "related_days": [
        24,
        31,
        32
      ],
      "progress_pct": 0
    },
    {
      "id": 10,
      "code": "AZ-204",
      "name": "Developing Solutions for Microsoft Azure (Exam AZ-204)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "retired",
      "status_note": "RETIRED on July 31, 2026. Succeeded by AI-200 (Azure AI Cloud Developer Associate). Retained as historical cloud developer reference.",
      "replacement_code": "AI-200",
      "retirement_date": "2026-07-31",
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/az-204/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/az-204",
      "practice_assessment_url": "",
      "skills_measured": [
        {
          "name": "[Historical] Azure Compute, Storage, Security & API Integration",
          "weight": "100%",
          "completed": false
        }
      ],
      "learn_modules": [],
      "recommended_playlists": [],
      "practical_labs": [],
      "related_days": [
        31,
        32
      ],
      "progress_pct": 0
    },
    {
      "id": 11,
      "code": "AI-300",
      "name": "Operationalizing Machine Learning and Generative AI Solutions (Exam AI-300)",
      "provider": "Microsoft",
      "role_level": "Associate / Specialty",
      "status": "active",
      "status_note": "Active MLOps & LLMOps credential covering production evaluation pipelines, monitoring, routing, and responsible AI governance.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "skills_measured": [
        {
          "name": "Build CI/CD evaluation pipelines for ML and GenAI models",
          "weight": "35-40%",
          "completed": false
        },
        {
          "name": "Implement AI Gateway routing, PTU capacity & cost/latency observability",
          "weight": "30-35%",
          "completed": false
        },
        {
          "name": "Enforce Responsible AI governance, safety shields & compliance",
          "weight": "25-30%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Foundry Observability & LLMOps",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "LLM Zoomcamp",
          "playlist_id": "PL3MmuxUbc_hIB4fSqLy_0AfTjVLpgjV3R",
          "url": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hIB4fSqLy_0AfTjVLpgjV3R",
          "channel": "DataTalksClub"
        }
      ],
      "practical_labs": [
        {
          "title": "Configure Automated RAGAS Regression Gate in GitHub Actions",
          "description": "Block prompt regressions before deployment.",
          "url": "https://opentelemetry.io/docs/"
        }
      ],
      "related_days": [
        26,
        27,
        28,
        33
      ],
      "progress_pct": 0
    },
    {
      "id": 12,
      "code": "AZ-305",
      "name": "Microsoft Certified: Azure Solutions Architect Expert (Exam AZ-305)",
      "provider": "Microsoft",
      "role_level": "Expert",
      "status": "active",
      "status_note": "Active premier Expert-level architecture certification — essential for Azure Data Architect, AI Solution Architect, and FDE Advisory roles.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/az-305/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/az-305",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/practice/assessment?assessment-type=practice",
      "skills_measured": [
        {
          "name": "Design identity, governance, and monitoring solutions",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Design data storage solutions (Relational, ADLS Gen2, Lakehouse)",
          "weight": "20-25%",
          "completed": false
        },
        {
          "name": "Design business continuity solutions (RPO/RTO, HA/DR)",
          "weight": "15-20%",
          "completed": false
        },
        {
          "name": "Design infrastructure solutions (Compute, Containers, Networking, Private Link)",
          "weight": "30-35%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Azure Architecture Center",
          "url": "https://learn.microsoft.com/azure/architecture/"
        },
        {
          "title": "Cloud Adoption Framework Landing Zones",
          "url": "https://learn.microsoft.com/azure/cloud-adoption-framework/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "AZ-305 Design Azure Infrastructure Study Playlist",
          "playlist_id": "PLlVtbbG169nHSnaP4ae33yQUI3zcmP5nP",
          "url": "https://www.youtube.com/playlist?list=PLlVtbbG169nHSnaP4ae33yQUI3zcmP5nP",
          "channel": "John Savill's Technical Training"
        }
      ],
      "practical_labs": [
        {
          "title": "Design Multi-Region Private Link AI + Lakehouse Landing Zone ADR",
          "description": "Produce an enterprise C4 blueprint + Terraform baseline.",
          "url": "https://learn.microsoft.com/azure/architecture/"
        }
      ],
      "related_days": [
        4,
        5,
        13,
        26,
        29,
        30,
        33,
        35
      ],
      "progress_pct": 0
    },
    {
      "id": 13,
      "code": "PL-300",
      "name": "Microsoft Certified: Power BI Data Analyst Associate (Exam PL-300)",
      "provider": "Microsoft",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active Associate certification; pairs directly with DP-600/DP-700 for Star Schema modeling and executive BI delivery.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/pl-300/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/pl-300",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/power-bi-data-analyst-associate/practice/assessment?assessment-type=practice",
      "skills_measured": [
        {
          "name": "Prepare the data (Power Query, profiling, transformations)",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Model the data (Star Schema, DAX measures, performance)",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Visualize and analyze the data",
          "weight": "25-30%",
          "completed": false
        },
        {
          "name": "Deploy and maintain assets (Workspaces, RLS, semantic models)",
          "weight": "15-20%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Power BI & Direct Lake Integration",
          "url": "https://learn.microsoft.com/fabric/get-started/direct-lake-overview"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Power BI & Enterprise Data Modeling",
          "playlist_id": "PLv2BtOtLblH13vCbf99BptWWk-EWx7QQG",
          "url": "https://www.youtube.com/playlist?list=PLv2BtOtLblH13vCbf99BptWWk-EWx7QQG",
          "channel": "Guy in a Cube"
        }
      ],
      "practical_labs": [
        {
          "title": "Model Gold Star Schema & Row-Level Security",
          "description": "Implement fact/dimension relationships and RLS roles.",
          "url": "https://learn.microsoft.com/en-us/credentials/exams/pl-300/"
        }
      ],
      "related_days": [
        3,
        12
      ],
      "progress_pct": 0
    },
    {
      "id": 14,
      "code": "GH-300",
      "name": "GitHub Copilot Certification (Exam GH-300 via Microsoft Learn)",
      "provider": "GitHub / Microsoft",
      "role_level": "Intermediate",
      "status": "active",
      "status_note": "Active certification validating enterprise AI-assisted software engineering, Copilot Agent Mode, privacy safeguards, and SDLC productivity.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/exams/gh-300/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/resources/study-guides/gh-300",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "skills_measured": [
        {
          "name": "Responsible AI, security vulnerabilities & Copilot governance",
          "weight": "15%",
          "completed": false
        },
        {
          "name": "Copilot plans, Agent Mode, CLI & PR reviews",
          "weight": "30%",
          "completed": false
        },
        {
          "name": "Data privacy, content exclusions & prompt context engineering",
          "weight": "30%",
          "completed": false
        },
        {
          "name": "Developer productivity, testing & SDLC acceleration",
          "weight": "25%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "GitHub Documentation & Copilot Guides",
          "url": "https://docs.github.com/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "GitHub Copilot Dev Days",
          "playlist_id": "PL0lo9MOBetEGEAvoSZiPwZ7FqVEQcJWrM",
          "url": "https://www.youtube.com/playlist?list=PL0lo9MOBetEGEAvoSZiPwZ7FqVEQcJWrM",
          "channel": "GitHub"
        }
      ],
      "practical_labs": [
        {
          "title": "Configure Repo Content Exclusions & AI-Assisted Pytest Generation",
          "description": "Apply FDE velocity with enterprise privacy controls.",
          "url": "https://docs.github.com/"
        }
      ],
      "related_days": [
        25,
        32
      ],
      "progress_pct": 0
    },
    {
      "id": 15,
      "code": "AB-100",
      "name": "Microsoft Certified: Agentic AI Business Solutions Architect (Exam AB-100)",
      "provider": "Microsoft",
      "role_level": "Architect",
      "status": "active",
      "status_note": "Newer Microsoft AB-series architect credential focused on enterprise agentic strategy, governance, and Microsoft Foundry / Copilot orchestration.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "study_guide_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "practice_assessment_url": "https://learn.microsoft.com/en-us/credentials/certifications/",
      "skills_measured": [
        {
          "name": "Align enterprise agentic AI architectures with business ROI & governance",
          "weight": "35%",
          "completed": false
        },
        {
          "name": "Design multi-agent workflows, HITL guardrails & knowledge grounding",
          "weight": "40%",
          "completed": false
        },
        {
          "name": "Establish adoption, risk management & lifecycle governance",
          "weight": "25%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Microsoft Foundry Agent Architecture",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Azure OpenAI Official Playlist",
          "playlist_id": "PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "url": "https://www.youtube.com/playlist?list=PLb9nVWmuEUuEJL56-DPucYtU0VDZhgt0f",
          "channel": "Microsoft"
        }
      ],
      "practical_labs": [
        {
          "title": "Draft Enterprise Multi-Agent Governance Blueprint & ROI Case",
          "description": "Combines FDE advisory with Agentic AI architecture.",
          "url": "https://learn.microsoft.com/azure/ai-foundry/"
        }
      ],
      "related_days": [
        23,
        29,
        30,
        34,
        35
      ],
      "progress_pct": 0
    },
    {
      "id": 16,
      "code": "DBX-DE-ASSOC",
      "name": "Databricks Certified Data Engineer Associate",
      "provider": "Databricks",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active industry credential validating Spark SQL, PySpark, Delta Lake, Auto Loader, and Databricks Workflows.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://www.databricks.com/learn/certification",
      "study_guide_url": "https://www.databricks.com/learn/certification",
      "practice_assessment_url": "https://www.databricks.com/learn/certification",
      "skills_measured": [
        {
          "name": "Databricks Lakehouse Platform & Compute Architecture",
          "weight": "24%",
          "completed": false
        },
        {
          "name": "ELT with Spark SQL & PySpark",
          "weight": "29%",
          "completed": false
        },
        {
          "name": "Incremental Data Processing (Delta Lake, Auto Loader, DLT)",
          "weight": "22%",
          "completed": false
        },
        {
          "name": "Production Pipelines & Unity Catalog Governance",
          "weight": "25%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Databricks Lakehouse Official Docs",
          "url": "https://docs.databricks.com/"
        },
        {
          "title": "Delta Lake Open Documentation",
          "url": "https://docs.delta.io/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Databricks Tech Talks and Webinars",
          "playlist_id": "PLTPXxbhUt-YUgMEAbxlPli9PMA48N9Sam",
          "url": "https://www.youtube.com/playlist?list=PLTPXxbhUt-YUgMEAbxlPli9PMA48N9Sam",
          "channel": "Databricks"
        }
      ],
      "practical_labs": [
        {
          "title": "Auto Loader JSON -> Silver Delta MERGE -> Gold Aggregations",
          "description": "Implement Medallion pipelines in PySpark.",
          "url": "https://docs.databricks.com/"
        }
      ],
      "related_days": [
        8,
        9,
        10
      ],
      "progress_pct": 0
    },
    {
      "id": 17,
      "code": "DBX-DE-PRO",
      "name": "Databricks Certified Data Engineer Professional",
      "provider": "Databricks",
      "role_level": "Professional",
      "status": "active",
      "status_note": "Active advanced credential for Spark tuning, Structured Streaming, CDC, Unity Catalog security, and CI/CD DataOps.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://www.databricks.com/learn/certification",
      "study_guide_url": "https://www.databricks.com/learn/certification",
      "practice_assessment_url": "https://www.databricks.com/learn/certification",
      "skills_measured": [
        {
          "name": "Data Modeling, Liquid Clustering & Delta Optimization",
          "weight": "20%",
          "completed": false
        },
        {
          "name": "Data Processing, CDC & Structured Streaming Watermarks",
          "weight": "30%",
          "completed": false
        },
        {
          "name": "Security, Governance, Testing & CI/CD Monitoring",
          "weight": "50%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "Apache Spark Official Performance Guide",
          "url": "https://spark.apache.org/docs/latest/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "Spark Performance Tuning Playlist",
          "playlist_id": "PLWAuYt0wgRcLCtWzUxNg4BjnYlCZNEVth",
          "url": "https://www.youtube.com/playlist?list=PLWAuYt0wgRcLCtWzUxNg4BjnYlCZNEVth",
          "channel": "Data Engineering Community"
        }
      ],
      "practical_labs": [
        {
          "title": "Diagnose Skewed Spark Joins & Enable AQE + Liquid Clustering",
          "description": "Benchmark stage shuffle reduction.",
          "url": "https://docs.databricks.com/"
        }
      ],
      "related_days": [
        9,
        10,
        14
      ],
      "progress_pct": 0
    },
    {
      "id": 18,
      "code": "DBX-GENAI",
      "name": "Databricks Certified Generative AI Engineer Associate",
      "provider": "Databricks",
      "role_level": "Associate",
      "status": "active",
      "status_note": "Active credential covering RAG pipelines, chunking, embeddings, Vector Search, agent tools, and LLM evaluation on Lakehouse.",
      "replacement_code": null,
      "retirement_date": null,
      "official_url": "https://www.databricks.com/learn/certification",
      "study_guide_url": "https://www.databricks.com/learn/certification",
      "practice_assessment_url": "https://www.databricks.com/learn/certification",
      "skills_measured": [
        {
          "name": "Design GenAI Applications & Prompt Guardrails",
          "weight": "14%",
          "completed": false
        },
        {
          "name": "Data Preparation, Chunking & Vector Search for RAG",
          "weight": "30%",
          "completed": false
        },
        {
          "name": "Application Development, Agent Tools & Evaluation",
          "weight": "38%",
          "completed": false
        },
        {
          "name": "Governance, Safety & Production Deployment",
          "weight": "18%",
          "completed": false
        }
      ],
      "learn_modules": [
        {
          "title": "LangChain & RAG Architecture Docs",
          "url": "https://docs.langchain.com/"
        }
      ],
      "recommended_playlists": [
        {
          "title": "LLM Zoomcamp",
          "playlist_id": "PL3MmuxUbc_hIB4fSqLy_0AfTjVLpgjV3R",
          "url": "https://www.youtube.com/playlist?list=PL3MmuxUbc_hIB4fSqLy_0AfTjVLpgjV3R",
          "channel": "DataTalksClub"
        }
      ],
      "practical_labs": [
        {
          "title": "Evaluate Chunk Size & Reranking Impact with RAGAS Metrics",
          "description": "Measure context recall and faithfulness.",
          "url": "https://docs.databricks.com/"
        }
      ],
      "related_days": [
        18,
        19,
        20,
        27
      ],
      "progress_pct": 0
    }
  ],
  "roadmapDays": [
    {
      "id": 1,
      "day_number": 1,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Data Engineering architecture, OLTP, OLAP, ETL and ELT",
      "track_slug": "data-engineering",
      "focus_summary": "Bridge 13.5 years of .NET/Azure OLTP expertise into analytical Data Engineering architectures, batch vs streaming, and ELT paradigms.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Data Engineering Course (freeCodeCamp) architectural overview & pipeline lifecycle"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study DE Fundamentals module: OLTP vs OLAP, ETL vs ELT, Batch vs Streaming"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Map a legacy .NET Azure SQL OLTP system to an ELT Lakehouse target diagram"
        }
      ],
      "module_slugs": [
        "de-fundamentals"
      ],
      "cert_codes": [
        "DP-900",
        "DP-700"
      ],
      "deliverable": "OLTP-to-ELT Migration Architecture Sketch & .NET-to-DE Comparison Notes",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 2,
      "day_number": 2,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Advanced SQL and Python for Data Engineering (Pandas & NumPy)",
      "track_slug": "data-engineering",
      "focus_summary": "Master analytical SQL (window functions, CTEs, MERGE) and vectorized Python transformations with Pandas and NumPy.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch SQL Interview Mastery & Python Data Loading tutorials"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Practice ROW_NUMBER deduplication, LAG/LEAD, and vectorized NumPy/Pandas transforms"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Build a Python script profiling messy CSV/JSON payloads into typed Parquet"
        }
      ],
      "module_slugs": [
        "de-fundamentals"
      ],
      "cert_codes": [
        "DP-700"
      ],
      "deliverable": "Idempotent SQL Deduplication Query & Vectorized Pandas Pipeline Script",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 3,
      "day_number": 3,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Data modeling, Data Warehouse, Data Lake, Lakehouse, SCD & CDC",
      "track_slug": "data-engineering",
      "focus_summary": "Design Kimball Star & Snowflake schemas, implement SCD Types 1/2/3, and architect log-based Change Data Capture (CDC).",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Guy in a Cube Data Modeling & Data Engineering Zoomcamp modeling module"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Compare Data Warehouse vs Data Lake vs Lakehouse and Star vs Snowflake schemas"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Design an SCD Type 2 Customer Dimension + CDC MERGE specification"
        }
      ],
      "module_slugs": [
        "de-fundamentals"
      ],
      "cert_codes": [
        "DP-700",
        "DP-600",
        "PL-300"
      ],
      "deliverable": "Enterprise Star Schema + SCD Type 2 Dimension Design",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 4,
      "day_number": 4,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Azure Data Lake Storage Gen2, HNS, RBAC/ACLs & Medallion Architecture",
      "track_slug": "data-engineering",
      "focus_summary": "Architect Bronze/Silver/Gold ADLS Gen2 lakes with Hierarchical Namespace, POSIX ACLs, Managed Identities, Parquet/Avro, and Lifecycle tiers.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch John Savill AZ-305 Storage & Identity architecture sections"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study ADLS Gen2 HNS, ABFSS paths, RBAC vs POSIX ACLs, and file sizing"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Define enterprise ADLS Gen2 folder taxonomy, Entra security groups & lifecycle rules"
        }
      ],
      "module_slugs": [
        "adls-gen2-medallion"
      ],
      "cert_codes": [
        "DP-700",
        "AZ-305"
      ],
      "deliverable": "ADLS Gen2 Medallion Folder & Security Governance Spec",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 5,
      "day_number": 5,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Azure Data Factory Architecture, IR/SHIR & Copy Pipelines",
      "track_slug": "data-engineering",
      "focus_summary": "Master ADF pipelines, linked services, datasets, Integration Runtimes, Self-Hosted IR HA, and high-throughput Copy activities.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch ADF Ingestion & Azure Master Class networking/identity videos"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Azure IR vs SHIR vs SSIS IR, DIU tuning, and parallel copy partitions"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Design an on-prem SQL -> SHIR -> ADLS Gen2 Bronze ingestion blueprint"
        }
      ],
      "module_slugs": [
        "azure-data-factory"
      ],
      "cert_codes": [
        "DP-700",
        "DP-203"
      ],
      "deliverable": "On-Premises-to-Azure SHIR Connectivity & Copy Architecture",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 6,
      "day_number": 6,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "ADF Metadata-Driven Dynamic Pipelines, Triggers, Monitoring & CI/CD",
      "track_slug": "data-engineering",
      "focus_summary": "Build parameterized watermark pipelines, Tumbling Window backfills, Mapping Data Flows vs Spark, error handling, and Git/ARM CI/CD.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Review ADF orchestration patterns and Azure Monitor alerting"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Lookup + ForEach watermark expressions and CI/CD branch promotion"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Author a JSON metadata control schema and dynamic ADF query expression"
        }
      ],
      "module_slugs": [
        "azure-data-factory"
      ],
      "cert_codes": [
        "DP-700"
      ],
      "deliverable": "Metadata-Driven Watermark Control Table & CI/CD Promotion Flow",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 7,
      "day_number": 7,
      "week_number": 1,
      "week_title": "Week 1 — Data Engineering Foundations",
      "title": "Week 1 Capstone — End-to-End Ingestion & Medallion Lakehouse Review",
      "track_slug": "data-engineering",
      "focus_summary": "Consolidate Week 1 modules, complete knowledge quizzes, and deliver an end-to-end Azure ingestion-to-Medallion architecture.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Review",
          "activity": "Complete quizzes on DE Fundamentals, ADLS Gen2, and ADF"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Synthesize ADF + SHIR + ADLS Gen2 Bronze/Silver/Gold design doc"
        },
        {
          "duration": "60 min",
          "mode": "Practice",
          "activity": "Review DP-900 / DP-700 storage & ingestion skills measured"
        }
      ],
      "module_slugs": [
        "de-fundamentals",
        "adls-gen2-medallion",
        "azure-data-factory"
      ],
      "cert_codes": [
        "DP-900",
        "DP-700"
      ],
      "deliverable": "Week 1 Reference Architecture & 100% Quiz Completion",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 8,
      "day_number": 8,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Azure Databricks Architecture, Apache Spark, PySpark & Spark SQL",
      "track_slug": "data-engineering",
      "focus_summary": "Understand Control vs Data Plane, Driver/Executor DAGs, narrow vs wide transformations, lazy actions, PySpark DataFrames & Spark SQL.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Databricks Roadmap & Spark Streaming architecture videos"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Catalyst optimizer, narrow vs wide stages, and PySpark DataFrame API"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Write PySpark Bronze-to-Silver cleansing and Spark SQL aggregations"
        }
      ],
      "module_slugs": [
        "databricks-spark"
      ],
      "cert_codes": [
        "DBX-DE-ASSOC"
      ],
      "deliverable": "PySpark Transformation Notebook & Spark Execution Plan Breakdown",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 9,
      "day_number": 9,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Delta Lake ACID, Unity Catalog, Workflows & Structured Streaming",
      "track_slug": "data-engineering",
      "focus_summary": "Master Delta Lake _delta_log internals, time travel, MERGE upserts, Unity Catalog 3-level governance, Auto Loader, and Structured Streaming.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Real-Time Data Streaming & Delta Lake deep-dive sessions"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Delta ACID commits, Unity Catalog RBAC/lineage, and streaming watermarks"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Write an Auto Loader + Delta MERGE streaming upsert handler"
        }
      ],
      "module_slugs": [
        "databricks-spark"
      ],
      "cert_codes": [
        "DBX-DE-ASSOC",
        "DBX-DE-PRO"
      ],
      "deliverable": "Delta MERGE + Auto Loader Streaming Pattern",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 10,
      "day_number": 10,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Databricks Performance Tuning, Liquid Clustering & Databricks SQL",
      "track_slug": "data-engineering",
      "focus_summary": "Eliminate Spark bottlenecks with AQE, Broadcast Hash Joins, skew mitigation, Liquid Clustering, OPTIMIZE/VACUUM, and Databricks SQL.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Spark Performance Tuning Playlist key episodes"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Analyze shuffle spill, skew, AQE, broadcast thresholds, and Liquid Clustering"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Create a Spark Performance Troubleshooting Playbook for enterprise clients"
        }
      ],
      "module_slugs": [
        "databricks-spark"
      ],
      "cert_codes": [
        "DBX-DE-PRO"
      ],
      "deliverable": "Spark & Delta Tuning Checklist (AQE, Broadcast, Liquid Clustering)",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 11,
      "day_number": 11,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Microsoft Fabric Architecture, OneLake, Shortcuts, Lakehouse & Warehouse",
      "track_slug": "data-engineering",
      "focus_summary": "Master Fabric's unified SaaS F-SKU architecture, OneLake zero-copy Shortcuts, Fabric Data Factory, Lakehouse vs Warehouse, and Notebooks.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch John Savill Microsoft Fabric Overview & Guy in a Cube Fabric playlist"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Compare Fabric Lakehouse (Spark + SQL Endpoint) vs Fabric Warehouse (T-SQL)"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Design an Enterprise OneLake + ADLS/S3 Shortcut topology"
        }
      ],
      "module_slugs": [
        "microsoft-fabric"
      ],
      "cert_codes": [
        "DP-700",
        "DP-600"
      ],
      "deliverable": "Microsoft Fabric OneLake & Workspace Governance Design",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 12,
      "day_number": 12,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Fabric Real-Time Intelligence, Direct Lake & Fabric vs ADF vs Databricks",
      "track_slug": "data-engineering",
      "focus_summary": "Architect Eventstreams + KQL Eventhouse, Power BI Direct Lake semantic models, and executive Fabric vs Databricks vs ADF comparisons.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Guy in a Cube Fabric Direct Lake & Power BI modeling tutorials"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Practice KQL queries and study Fabric vs Databricks vs ADF selection criteria"
        },
        {
          "duration": "60 min",
          "mode": "Advisory Lab",
          "activity": "Write an executive advisory memo comparing Fabric vs Databricks for an enterprise client"
        }
      ],
      "module_slugs": [
        "microsoft-fabric"
      ],
      "cert_codes": [
        "DP-700",
        "DP-600",
        "PL-300"
      ],
      "deliverable": "Executive Comparison Brief: Fabric vs Databricks vs ADF",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 13,
      "day_number": 13,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Snowflake, Kafka, Event Hubs, Airflow, Iceberg, dbt & Microsoft Purview",
      "track_slug": "data-engineering",
      "focus_summary": "Master the wider modern data stack, open table formats (Iceberg vs Delta), Microsoft Purview governance/lineage, DataOps, and cost tuning.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Data Engineering Zoomcamp Kafka/dbt/Airflow architecture walkthroughs"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study dbt incremental models, Airflow DAGs, Iceberg, Event Hubs & Purview"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Build a multi-platform Architecture Selection Matrix in Architecture Lab"
        }
      ],
      "module_slugs": [
        "modern-data-ecosystem"
      ],
      "cert_codes": [
        "DP-700",
        "AZ-305"
      ],
      "deliverable": "Enterprise Data Technology Selection Matrix & Purview Governance Plan",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 14,
      "day_number": 14,
      "week_number": 2,
      "week_title": "Week 2 — Spark, Databricks, Fabric & Data Ecosystem",
      "title": "Week 2 Capstone — Enterprise Data Architect Case Study & DP-700 Prep",
      "track_slug": "data-engineering",
      "focus_summary": "Complete all Track 1 quizzes, review DP-700/DP-600/Databricks skill checklists, and deliver a complete enterprise Data Architecture proposal.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Assessment",
          "activity": "Complete Databricks, Fabric, and Modern Data Ecosystem quizzes"
        },
        {
          "duration": "60 min",
          "mode": "Cert Check",
          "activity": "Update DP-700 & DP-600 skills measured checklists in Certification Hub"
        },
        {
          "duration": "60 min",
          "mode": "Capstone",
          "activity": "Draft a full Data Platform Modernization proposal (Synapse -> Fabric + Databricks)"
        }
      ],
      "module_slugs": [
        "databricks-spark",
        "microsoft-fabric",
        "modern-data-ecosystem"
      ],
      "cert_codes": [
        "DP-700",
        "DP-600",
        "DBX-DE-PRO"
      ],
      "deliverable": "Track 1 Complete — Enterprise Data Platform Modernization Blueprint",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 15,
      "day_number": 15,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "AI/ML/DL Fundamentals, Transformers, Tokens, Embeddings & Prompting",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Master AI/ML taxonomy, Transformer attention, token economics, embedding spaces, TTFT/TPS inference, evaluation, and prompt engineering.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch freeCodeCamp Machine Learning & Krish Naik ML project walkthrough"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Transformers, context windows, cosine similarity, and structured prompts"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Write Python cosine similarity & prompt evaluation test cases"
        }
      ],
      "module_slugs": [
        "ai-ml-fundamentals"
      ],
      "cert_codes": [
        "AI-901"
      ],
      "deliverable": "Classical ML vs GenAI Decision Guide & Embedding Similarity Lab",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 16,
      "day_number": 16,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Microsoft Foundry Architecture (vs Legacy Names), Model Catalog & Deployments",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Master current Microsoft Foundry terminology (vs Azure AI Studio/Foundry), Model Catalog, Standard vs PTU deployments, and Entra auth.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Microsoft Azure OpenAI & Foundry official playlist sessions"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Map legacy Cognitive Services/AI Studio terminology to Microsoft Foundry"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Build a DefaultAzureCredential Python client targeting a Foundry deployment"
        }
      ],
      "module_slugs": [
        "microsoft-foundry-azure-ai"
      ],
      "cert_codes": [
        "AI-901",
        "AI-103"
      ],
      "deliverable": "Microsoft Foundry Terminology Map & PTU vs Standard Sizing Sheet",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 17,
      "day_number": 17,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Azure OpenAI, Document Intelligence, Azure AI Search & Content Safety",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Integrate Foundry Tools (Document Intelligence, Content Safety Prompt Shields), Azure AI Search, and Foundry Observability.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Generative AI on Azure Cloud & Semantic Kernel integration videos"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Document Intelligence Markdown extraction & Content Safety categories"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Diagram a secure PDF-to-Foundry ingestion & Content Safety pipeline"
        }
      ],
      "module_slugs": [
        "microsoft-foundry-azure-ai"
      ],
      "cert_codes": [
        "AI-103"
      ],
      "deliverable": "Enterprise Document Intelligence + Content Safety Architecture",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 18,
      "day_number": 18,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Enterprise RAG Architecture: Ingestion, Chunking, Embeddings & Vector DBs",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Design layout-aware chunking pipelines, embedding selection, and Vector Database indexing (Azure AI Search, Qdrant, pgvector).",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch freeCodeCamp Vector Databases Full Course"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Compare chunking strategies (fixed, semantic, parent-child) & HNSW indexing"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Implement a layout-preserving Markdown chunker in Python"
        }
      ],
      "module_slugs": [
        "enterprise-rag"
      ],
      "cert_codes": [
        "AI-103",
        "DBX-GENAI"
      ],
      "deliverable": "Chunking & Vector Indexing Strategy Spec",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 19,
      "day_number": 19,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Hybrid Search (BM25 + Vector + RRF), Semantic Reranking & Grounded Citations",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Combine lexical BM25 + dense vector search via RRF, add cross-encoder reranking, and enforce strict verifiable citations.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch LLM Zoomcamp RAG & Reranker Demo walkthroughs"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Reciprocal Rank Fusion (RRF), cross-encoder reranking, and citation grounding"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Implement RRF fusion + citation verification logic in Python"
        }
      ],
      "module_slugs": [
        "enterprise-rag"
      ],
      "cert_codes": [
        "AI-103",
        "DBX-GENAI"
      ],
      "deliverable": "Two-Stage Hybrid Retrieval + Reranking Pipeline",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 20,
      "day_number": 20,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Advanced RAG: GraphRAG, Permission-Aware RAG (ACLs) & RAGAS Evaluation",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Architect GraphRAG for global corpus synthesis, Entra ID ACL security trimming, hallucination mitigation, and RAGAS evaluation.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch LLM Zoomcamp Evaluation & Advanced RAG modules"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study GraphRAG community summaries, OData ACL trimming & RAGAS 4 metrics"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Build a golden RAG evaluation dataset and security-trimming filter spec"
        }
      ],
      "module_slugs": [
        "enterprise-rag"
      ],
      "cert_codes": [
        "AI-103",
        "DBX-GENAI"
      ],
      "deliverable": "Permission-Aware RAG Security & RAGAS Eval Framework",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 21,
      "day_number": 21,
      "week_number": 3,
      "week_title": "Week 3 — AI, Microsoft Foundry & Enterprise RAG",
      "title": "Week 3 Capstone — Enterprise Knowledge Assistant & AI-901/AI-103 Review",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Validate AI Fundamentals & Enterprise RAG mastery via quizzes, resource checks, and a full Enterprise Knowledge Assistant architecture.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Assessment",
          "activity": "Complete quizzes for AI/ML, Microsoft Foundry, and Enterprise RAG"
        },
        {
          "duration": "60 min",
          "mode": "Cert Check",
          "activity": "Update AI-901 & AI-103 certification skills measured checklists"
        },
        {
          "duration": "60 min",
          "mode": "Capstone",
          "activity": "Produce Enterprise Knowledge Assistant Architecture (Foundry + AI Search + ACLs)"
        }
      ],
      "module_slugs": [
        "ai-ml-fundamentals",
        "microsoft-foundry-azure-ai",
        "enterprise-rag"
      ],
      "cert_codes": [
        "AI-901",
        "AI-103"
      ],
      "deliverable": "Enterprise Knowledge Assistant Reference Blueprint",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 22,
      "day_number": 22,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Agentic AI Architecture, Tool/Function Calling, Structured Outputs & Memory",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Design ReAct and Plan-Execute agents with strict Pydantic/JSON tool schemas and working/episodic/semantic memory.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch LangGraph Complete Course (first half: state, tools, memory)"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study function calling, constrained structured outputs, and memory layers"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Implement typed Pydantic tool schemas & bounded loop safeguards"
        }
      ],
      "module_slugs": [
        "agentic-ai-mcp"
      ],
      "cert_codes": [
        "AI-103"
      ],
      "deliverable": "Typed Enterprise Tool-Calling Agent Spec",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 23,
      "day_number": 23,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Multi-Agent Orchestration & Human-in-the-Loop (HITL) Workflows",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Architect supervisor, handoff, and hierarchical multi-agent topologies with deterministic HITL approval gates.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch LangGraph Multi-Agent & HITL interruption patterns"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Compare Supervisor vs Handoff vs Swarm orchestration & checkpoint persistence"
        },
        {
          "duration": "60 min",
          "mode": "Architecture Lab",
          "activity": "Design a multi-agent workflow with HITL approval before database mutations"
        }
      ],
      "module_slugs": [
        "agentic-ai-mcp"
      ],
      "cert_codes": [
        "AI-103",
        "AB-100"
      ],
      "deliverable": "Multi-Agent HITL State Machine Diagram",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 24,
      "day_number": 24,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Model Context Protocol (MCP) & Agent-to-Agent (A2A) Communication",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Build standardized MCP servers exposing enterprise tools/resources/prompts and understand A2A cross-agent interoperability.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Reading",
          "activity": "Study Model Context Protocol official specification (modelcontextprotocol.io)"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Map MCP Tools/Resources/Prompts and A2A Agent Cards to enterprise APIs"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Design an MCP Server wrapping internal Azure SQL/Fabric metrics"
        }
      ],
      "module_slugs": [
        "agentic-ai-mcp"
      ],
      "cert_codes": [
        "AI-103",
        "AI-200"
      ],
      "deliverable": "Enterprise MCP Server Interface & Security Scope Design",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 25,
      "day_number": 25,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Agent Frameworks: Foundry Agent Service, Semantic Kernel, LangGraph & OpenAI Agents SDK",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Compare Microsoft Semantic Kernel (.NET/Python), Foundry Agent Service, LangGraph, LangChain, and OpenAI Agents SDK for enterprise delivery.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Microsoft Semantic Kernel Enterprise Plugins & LangChain routing videos"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study framework selection trade-offs across .NET vs Python customer teams"
        },
        {
          "duration": "60 min",
          "mode": "Advisory Lab",
          "activity": "Draft an Agent Framework Selection Decision Matrix for enterprise clients"
        }
      ],
      "module_slugs": [
        "agentic-ai-mcp"
      ],
      "cert_codes": [
        "AI-103",
        "GH-300"
      ],
      "deliverable": "Agent Framework Selection Matrix (.NET Semantic Kernel vs LangGraph vs OpenAI SDK)",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 26,
      "day_number": 26,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Enterprise AI Architecture: Model Routing, AI Gateways (APIM) & Prompt Injection Defense",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Architect Azure API Management AI Gateways for TPM quotas, multi-region failover, semantic caching, model routing, and Prompt Shields.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch AI Architecture & Production Data/AI integration tutorials"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study APIM AI Gateway policies, SLM cascading, and indirect prompt injection defense"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Configure a cascading Model Router & Spotlighting untrusted-context wrapper"
        }
      ],
      "module_slugs": [
        "ai-architecture-llmops"
      ],
      "cert_codes": [
        "AI-300",
        "AZ-305"
      ],
      "deliverable": "AI Gateway + Cascading Model Router Architecture",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 27,
      "day_number": 27,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Responsible AI, Privacy, Cost Optimization, OpenTelemetry & LLMOps Evals",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Operationalize Responsible AI, Zero Data Retention, PTU/Batch cost optimization, OpenTelemetry GenAI traces, and CI/CD eval gates.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch LLM Zoomcamp Monitoring & Evaluation Playlist sessions"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study OpenTelemetry GenAI semantic conventions, LLMOps CI/CD, and FinOps"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Design an automated PR evaluation gate (faithfulness + latency + safety)"
        }
      ],
      "module_slugs": [
        "ai-architecture-llmops"
      ],
      "cert_codes": [
        "AI-300",
        "DBX-GENAI"
      ],
      "deliverable": "LLMOps CI/CD Evaluation Gate & Cost Optimization Plan",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 28,
      "day_number": 28,
      "week_number": 4,
      "week_title": "Week 4 — Agentic AI, MCP & Production LLMOps",
      "title": "Week 4 Capstone — Production Multi-Agent System & Governance Review",
      "track_slug": "artificial-intelligence",
      "focus_summary": "Complete Track 2 quizzes and design an end-to-end secure, observable multi-agent enterprise AI architecture.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Assessment",
          "activity": "Complete Agentic AI & LLMOps quizzes and update AI-103/AI-300 checklists"
        },
        {
          "duration": "60 min",
          "mode": "Architecture",
          "activity": "Combine APIM Gateway + Foundry + AI Search + MCP + HITL into one system diagram"
        },
        {
          "duration": "60 min",
          "mode": "Review",
          "activity": "Perform a simulated InfoSec & Responsible AI threat review on your design"
        }
      ],
      "module_slugs": [
        "agentic-ai-mcp",
        "ai-architecture-llmops"
      ],
      "cert_codes": [
        "AI-103",
        "AI-300"
      ],
      "deliverable": "Track 2 Complete — Production Multi-Agent Reference Architecture",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 29,
      "day_number": 29,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "FDE Mindset, Role Positioning & Technical Discovery Mastery",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Internalize FDE responsibilities vs Architect/SWE/Consultant, run structured technical discovery, and study the Manufacturing ERP case study.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch AZ-305 Architecture Discovery & Azure Master Class selections"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study FDE Fundamentals & Manufacturing ERP Customer Problem -> Solution"
        },
        {
          "duration": "60 min",
          "mode": "Practice",
          "activity": "Run a mock 5-pillar discovery checklist for a customer Data/AI problem"
        }
      ],
      "module_slugs": [
        "fde-fundamentals"
      ],
      "cert_codes": [
        "AZ-305",
        "AB-100"
      ],
      "deliverable": "FDE 48-Hour Discovery Playbook & Stakeholder Matrix",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 30,
      "day_number": 30,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "Solution Architecture, ADRs, NFRs, TCO/ROI & Build-vs-Buy Consulting",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Translate business goals into NFRs, write executive ADRs, model 3-year TCO/ROI, and master the Healthcare Build-vs-Buy case study.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch AZ-305 Infrastructure & Governance Playlist episodes"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study ADR format, NFR baselines, Build-vs-Buy, and Healthcare AI case study"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Write a 1-page ADR + 3-year TCO comparison for a target customer scenario"
        }
      ],
      "module_slugs": [
        "solution-architecture-consulting"
      ],
      "cert_codes": [
        "AZ-305",
        "AB-100"
      ],
      "deliverable": "Executive ADR + Build-vs-Buy TCO Proposal",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 31,
      "day_number": 31,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "Enterprise Python Integration with FastAPI, Pydantic & Entra ID Auth",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Translate ASP.NET Core expertise into FastAPI async microservices, Entra JWT/Managed Identity auth, and legacy .NET integration bridges.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch FastAPI Production Course (Pydantic, Auth, Dependencies)"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study FDE Engineering Implementation & FinTech Scoring Bridge case study"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Build & test a FastAPI async integration endpoint with Pydantic validation"
        }
      ],
      "module_slugs": [
        "fde-engineering-implementation"
      ],
      "cert_codes": [
        "AI-200",
        "GH-300"
      ],
      "deliverable": "FastAPI + HTTPX Async Customer Integration Service",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 32,
      "day_number": 32,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "PoC-to-MVP Velocity: Docker, Terraform, GitHub Actions & Azure DevOps",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Package solutions in multi-stage Docker images, provision Azure Container Apps with Terraform, and automate CI/CD with GitHub/Azure DevOps.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch freeCodeCamp Docker & Terraform Full Courses (targeted modules)"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study PoC vs MVP gates, Terraform remote state, and CI/CD YAML pipelines"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Author a production Dockerfile + Terraform Container Apps skeleton"
        }
      ],
      "module_slugs": [
        "fde-engineering-implementation"
      ],
      "cert_codes": [
        "AI-200",
        "GH-300",
        "AZ-305"
      ],
      "deliverable": "Containerized MVP + Terraform & CI/CD Pipeline Blueprint",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 33,
      "day_number": 33,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "Customer Onboarding, Live Demos, Pilots & Production Readiness Reviews",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Master executive solution demos, quantitative pilot exit criteria, Private Link deployment, and Production Readiness Reviews (PRR).",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Docker/Kubernetes Production Readiness & Azure Governance sessions"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Customer Delivery module & Global Retail AI Rollout case study"
        },
        {
          "duration": "60 min",
          "mode": "Lab",
          "activity": "Customize a Production Readiness Review (PRR) checklist for an AI pilot"
        }
      ],
      "module_slugs": [
        "customer-delivery-advisory"
      ],
      "cert_codes": [
        "AZ-305",
        "AI-300"
      ],
      "deliverable": "Pilot Exit Criteria + Production Readiness Review (PRR) Gate Doc",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 34,
      "day_number": 34,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "Knowledge Transfer, Technical Handover, Adoption KPIs & Workshops",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Design customer adoption telemetry, champions programs, corporate training workshops, and zero-dependency incident-drill handovers.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Video",
          "activity": "Watch Azure Weekly & Architecture Governance updates"
        },
        {
          "duration": "60 min",
          "mode": "Deep Dive",
          "activity": "Study Knowledge Transfer, L1/L2 runbooks & Customer Success KPI frameworks"
        },
        {
          "duration": "60 min",
          "mode": "Advisory Lab",
          "activity": "Draft a 90-minute Customer Architecture Workshop & Handover Runbook"
        }
      ],
      "module_slugs": [
        "customer-delivery-advisory",
        "solution-architecture-consulting"
      ],
      "cert_codes": [
        "AB-100",
        "AZ-305"
      ],
      "deliverable": "Customer Handover Runbook & Adoption Telemetry Plan",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    },
    {
      "id": 35,
      "day_number": 35,
      "week_number": 5,
      "week_title": "Week 5 — Forward Deployed Engineering & Career Launch",
      "title": "Day 35 Career Transformation Capstone — Executive Mock Delivery & Portfolio",
      "track_slug": "forward-deployed-engineering",
      "focus_summary": "Present a unified Data + AI + FDE customer transformation combining Fabric/Databricks, Microsoft Foundry RAG/Agents, and FastAPI/Terraform delivery.",
      "estimated_hours": 3.0,
      "schedule_blocks": [
        {
          "duration": "60 min",
          "mode": "Review",
          "activity": "Complete all remaining module quizzes & verify 100% roadmap readiness"
        },
        {
          "duration": "60 min",
          "mode": "Mock Pitch",
          "activity": "Rehearse a 15-minute FDE/AI Architect executive pitch bridging .NET/Azure + Data + AI"
        },
        {
          "duration": "60 min",
          "mode": "Portfolio",
          "activity": "Finalize ADRs, Architecture Lab briefs, and target certification exam dates (DP-700, AI-103, AZ-305)"
        }
      ],
      "module_slugs": [
        "fde-fundamentals",
        "solution-architecture-consulting",
        "fde-engineering-implementation",
        "customer-delivery-advisory"
      ],
      "cert_codes": [
        "DP-700",
        "AI-103",
        "AZ-305"
      ],
      "deliverable": "35-Day Career Transformation Capstone Portfolio & Interview Pitch",
      "is_completed": false,
      "hours_logged": 0.0,
      "notes": ""
    }
  ],
  "mlStudioKnowledge": [
    {
      "id": "ml_rag_architecture",
      "category": "RAG & Vector Search",
      "title": "Enterprise Retrieval-Augmented Generation (RAG) & Hybrid Search",
      "keywords": [
        "rag",
        "retrieval",
        "augmented",
        "generation",
        "chunking",
        "vector",
        "bm25",
        "hybrid",
        "reranking",
        "rrf",
        "grounding",
        "citations",
        "hallucination",
        "permission",
        "acl",
        "graphrag",
        "ragas"
      ],
      "answer": "Enterprise RAG combines layout-aware document extraction (Azure Document Intelligence) with structure-preserving chunking (400-800 tokens), dense vector embeddings, and Hybrid Search (BM25 lexical + Vector semantic merged via Reciprocal Rank Fusion). Passing top-50 candidates into a Semantic Cross-Encoder Reranker selects the top-5 chunks for grounded citation generation. Enforce Entra ID document ACL filters BEFORE retrieval (Permission-Aware RAG), use GraphRAG for global corpus synthesis, and measure quality via RAGAS (Faithfulness, Context Precision, Context Recall, Answer Relevance).",
      "url": "#module/enterprise-rag",
      "source": "ML Studio Knowledge Base — Enterprise RAG & Google/Microsoft Vector Search Patterns"
    },
    {
      "id": "ml_google_vertex_vs_foundry",
      "category": "Cloud ML Studio & Foundry",
      "title": "Proxy ML Studio: Microsoft Foundry vs Google Cloud Vertex AI & Azure ML",
      "keywords": [
        "ml studio",
        "foundry",
        "microsoft foundry",
        "azure ai foundry",
        "azure ai studio",
        "google",
        "vertex ai",
        "model catalog",
        "ptu",
        "deployment",
        "inference",
        "observability"
      ],
      "answer": "Microsoft Foundry (formerly Azure AI Studio / Azure AI Foundry) is Microsoft's unified enterprise AI studio—analogous to Google Cloud's Vertex AI Studio. It provides a Model Catalog (Azure OpenAI GPT-4o/o-series, Meta Llama, DeepSeek, Phi), Foundry Tools (formerly Azure Cognitive Services: Document Intelligence, Speech, Content Safety), Azure AI Search, Foundry Agent Service, and OpenTelemetry Observability. Use Global/Data Zone Standard deployments for elastic pilot workloads and Provisioned Throughput Units (PTUs) for predictable enterprise P95 latency.",
      "url": "#module/microsoft-foundry-azure-ai",
      "source": "ML Studio Knowledge Base — Microsoft Foundry & Cloud AI Studio Comparison"
    },
    {
      "id": "ml_llm_transformers",
      "category": "Machine Learning & LLMs",
      "title": "ML Fundamentals, Transformers, Tokens, Embeddings & Inference",
      "keywords": [
        "machine learning",
        "ml",
        "deep learning",
        "nlp",
        "transformer",
        "attention",
        "token",
        "context window",
        "embedding",
        "cosine",
        "ttft",
        "tps",
        "supervised",
        "unsupervised",
        "prompt engineering",
        "quantization"
      ],
      "answer": "Choose classical Supervised ML (XGBoost/LightGBM) for structured tabular prediction (churn, pricing) and Generative AI / Transformer LLMs for unstructured synthesis and reasoning. Transformers use self-attention across context windows measured in tokens (~4 chars). Embeddings map semantic meaning into dense vectors compared via cosine similarity. Measure inference via Time to First Token (TTFT) and Tokens Per Second (TPS), and enforce deterministic JSON outputs via Pydantic/JSON Schema.",
      "url": "#module/ai-ml-fundamentals",
      "source": "ML Studio Knowledge Base — Google ML & Transformer Foundations"
    },
    {
      "id": "ml_agents_mcp",
      "category": "Agentic AI & MCP",
      "title": "AI Agents, Multi-Agent Orchestration, MCP & A2A",
      "keywords": [
        "agent",
        "agentic",
        "mcp",
        "model context protocol",
        "a2a",
        "langgraph",
        "langchain",
        "semantic kernel",
        "openai agents sdk",
        "tool calling",
        "function calling",
        "hitl",
        "human in the loop",
        "memory"
      ],
      "answer": "Agentic AI runs LLMs inside controlled Observe-Reason-Act loops with typed Tool/Function Calling, Structured Outputs, and layered Memory (working, episodic, semantic). Standardize external tool integrations once via Model Context Protocol (MCP: Tools, Resources, Prompts) and cross-agent delegation via Agent-to-Agent (A2A). Choose Semantic Kernel for .NET/C# enterprises, Microsoft Foundry Agent Service for managed Azure governance, LangGraph for complex cyclic HITL state machines, or OpenAI Agents SDK for lightweight Python handoffs.",
      "url": "#module/agentic-ai-mcp",
      "source": "ML Studio Knowledge Base — Agentic AI & MCP Architecture"
    },
    {
      "id": "ml_llmops_security",
      "category": "LLMOps & AI Gateway",
      "title": "AI Gateways, Model Routing, Prompt Injection Defense & LLMOps",
      "keywords": [
        "llmops",
        "mlops",
        "gateway",
        "apim",
        "routing",
        "prompt injection",
        "responsible ai",
        "privacy",
        "cost",
        "opentelemetry",
        "eval",
        "evaluation",
        "monitoring",
        "security"
      ],
      "answer": "Production AI requires an AI Gateway (Azure API Management GenAI policies or Databricks Unity Gateway) for per-tenant TPM quotas, multi-region 429 failover, semantic caching, and OpenTelemetry tracing. Optimize spend by routing simple queries to SLMs (gpt-4o-mini/Phi-4) and complex tasks to frontier models. Defend against direct and indirect prompt injection using Content Safety Prompt Shields and Spotlighting delimiters, and gate every release with CI/CD evaluation pipelines.",
      "url": "#module/ai-architecture-llmops",
      "source": "ML Studio Knowledge Base — Production LLMOps & AI Gateway Guide"
    },
    {
      "id": "de_fabric_vs_databricks",
      "category": "Data Engineering",
      "title": "Microsoft Fabric vs Azure Databricks vs Synapse vs Snowflake",
      "keywords": [
        "fabric",
        "onelake",
        "shortcuts",
        "direct lake",
        "databricks",
        "spark",
        "delta",
        "synapse",
        "snowflake",
        "adf",
        "data factory",
        "iceberg",
        "purview",
        "dbt",
        "kafka",
        "airflow"
      ],
      "answer": "Choose Microsoft Fabric for unified SaaS analytics on OneLake with F-SKU capacity and Power BI Direct Lake zero-copy speed (and migrate legacy Azure Synapse workloads toward Fabric). Choose Azure Databricks for heavy PySpark/ML, Photon acceleration, Unity Catalog governance, and multi-cloud Lakehouse workloads—or link Databricks ADLS Gen2 Delta tables into Fabric via zero-copy OneLake Shortcuts. Use ADF Self-Hosted IR for private on-prem SQL migrations, dbt for SQL transforms, Event Hubs/Kafka for streaming, and Microsoft Purview for end-to-end lineage.",
      "url": "#architecture-lab",
      "source": "ML Studio Knowledge Base — Enterprise Data Platform Decision Matrix"
    },
    {
      "id": "de_medallion_modeling",
      "category": "Data Engineering",
      "title": "Medallion Architecture, Star Schema, SCD Type 2 & CDC",
      "keywords": [
        "medallion",
        "bronze",
        "silver",
        "gold",
        "star schema",
        "snowflake schema",
        "scd",
        "slowly changing",
        "cdc",
        "change data capture",
        "oltp",
        "olap",
        "etl",
        "elt",
        "adls",
        "hns",
        "parquet"
      ],
      "answer": "Modern cloud analytics uses ELT into ADLS Gen2 (with Hierarchical Namespace for atomic O(1) directory commits and POSIX ACLs) structured as Bronze (immutable raw), Silver (cleansed, deduplicated Delta/Iceberg), and Gold (Kimball Star Schema facts and SCD Type 2 dimensions). Use log-based CDC (Debezium, Azure SQL CDC, Fabric Mirroring) instead of heavy polling, and store analytical columns in Parquet/Delta rather than CSV/JSON.",
      "url": "#module/de-fundamentals",
      "source": "ML Studio Knowledge Base — Data Modeling & Medallion Architecture"
    },
    {
      "id": "cert_status_2026",
      "category": "Certifications",
      "title": "Microsoft & Databricks Certification Status (Active vs Retired Replacements)",
      "keywords": [
        "certification",
        "cert",
        "exam",
        "dp-203",
        "dp-700",
        "dp-600",
        "dp-900",
        "ai-900",
        "ai-901",
        "ai-102",
        "ai-103",
        "az-204",
        "ai-200",
        "ai-300",
        "az-305",
        "pl-300",
        "gh-300",
        "retired"
      ],
      "answer": "Current certification statuses: DP-203 retired March 31, 2025 -> replaced by DP-700 (Fabric Data Engineer Associate). AI-900 retired June 30, 2026 -> replaced by AI-901 (Azure AI Fundamentals). AI-102 retired June 30, 2026 -> replaced by AI-103 (Azure AI Apps & Agents Developer Associate). AZ-204 retired July 31, 2026 -> replaced by AI-200 (Azure AI Cloud Developer Associate). Active priority exams: DP-700, DP-600, DP-900, AI-901, AI-103, AI-200, AI-300, AZ-305, PL-300, GH-300, AB-100, and Databricks Associate/Professional/GenAI.",
      "url": "#certifications",
      "source": "ML Studio Knowledge Base — Validated 2025-2026 Certification Catalog"
    },
    {
      "id": "fde_delivery_playbook",
      "category": "Forward Deployed Engineering",
      "title": "FDE Role, ADRs, FastAPI Integration & Customer Delivery",
      "keywords": [
        "fde",
        "forward deployed",
        "customer",
        "discovery",
        "adr",
        "fastapi",
        "docker",
        "terraform",
        "ci/cd",
        "prr",
        "production readiness",
        "handover",
        "build vs buy",
        "tco",
        "roi"
      ],
      "answer": "A Forward Deployed Engineer bridges Solution Architecture and hands-on rapid engineering inside customer environments. Run 48-hour discovery spikes on live schemas, document trade-offs in 1-page ADRs with 3-year TCO/ROI, build async Python FastAPI + Entra Managed Identity integration bridges (mapping cleanly from ASP.NET Core), ship containerized MVPs via Docker + Terraform + CI/CD, and pass Production Readiness Reviews (PRR) before incident-drill handover.",
      "url": "#module/fde-fundamentals",
      "source": "ML Studio Knowledge Base — Forward Deployed Engineering Playbook"
    },
    {
      "id": "roadmap_35_day",
      "category": "35-Day Roadmap",
      "title": "35-Day Career Transformation Plan (3 Hours Daily)",
      "keywords": [
        "roadmap",
        "35 day",
        "week 1",
        "week 2",
        "week 3",
        "week 4",
        "week 5",
        "day 1",
        "day 2",
        "day 3",
        "schedule",
        "plan",
        "hours"
      ],
      "answer": "The 35-day transformation (3 hours/day default: 60m Official Video + 60m Deep Dive + 60m Lab) spans: Week 1 (DE Foundations, SQL/Python, Modeling, ADLS Gen2, ADF), Week 2 (Databricks/Spark, Delta, Fabric, Modern Stack), Week 3 (AI/ML, Microsoft Foundry, Enterprise RAG), Week 4 (Agentic AI, MCP, AI Gateways & LLMOps), and Week 5 (FDE Discovery, ADRs, FastAPI/Docker/Terraform, PRR & Capstone).",
      "url": "#roadmap",
      "source": "ML Studio Knowledge Base — 35-Day Transformation Planner"
    }
  ]
};
