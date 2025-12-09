<?php
// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

try {
    require_once 'php/config.php';
    echo "✅ Database connection successful\n";

    // Check if admin_users table exists
    try {
        $stmt = $pdo->query("DESCRIBE admin_users");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo "✅ admin_users table exists with columns:\n";
        foreach ($columns as $column) {
            echo "  - " . $column['Field'] . " (" . $column['Type'] . ")\n";
        }
        
        // Check if there are any admin users
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM admin_users");
        $count = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
        echo "✅ Found $count admin users in the table\n";
        
        if ($count > 0) {
            // Show the first admin user (without password)
            $stmt = $pdo->query("SELECT admin_id, admin_username FROM admin_users LIMIT 1");
            $admin = $stmt->fetch(PDO::FETCH_ASSOC);
            echo "Sample admin user: ID=" . $admin['admin_id'] . ", Username=" . $admin['admin_username'] . "\n";
        }
        
    } catch (PDOException $e) {
        echo "❌ Error accessing admin_users table: " . $e->getMessage() . "\n";
        
        // Check what tables exist
        echo "\nChecking existing tables:\n";
        try {
            $stmt = $pdo->query("SHOW TABLES");
            $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
            foreach ($tables as $table) {
                echo "  - $table\n";
            }
        } catch (PDOException $ex) {
            echo "❌ Error listing tables: " . $ex->getMessage() . "\n";
        }
    }
    
} catch (PDOException $e) {
    echo "❌ Database connection failed: " . $e->getMessage() . "\n";
    echo "Please check your database configuration in php/config.php\n";
}
?>