/**
 * Storage Service - StepEasy Mobile App
 * Serviço de Armazenamento - App Mobile StepEasy
 * 
 * This service handles local storage operations.
 * Este serviço gerencia operações de armazenamento local.
 */

import 'package:shared_preferences/shared_preferences.dart';
import 'package:hive_flutter/hive_flutter.dart';

class StorageService {
  // Singleton instance / Instância singleton
  static final StorageService _instance = StorageService._internal();
  static StorageService get instance => _instance;
  
  // Private constructor / Construtor privado
  StorageService._internal();
  
  // SharedPreferences instance / Instância do SharedPreferences
  SharedPreferences? _prefs;
  
  // Hive boxes / Caixas do Hive
  late Box<String> _stringBox;
  late Box<int> _intBox;
  late Box<bool> _boolBox;
  late Box<double> _doubleBox;
  late Box<List<dynamic>> _listBox;
  late Box<Map<dynamic, dynamic>> _mapBox;

  /// Initialize the storage service / Inicializar o serviço de armazenamento
  Future<void> initialize() async {
    try {
      // Initialize SharedPreferences / Inicializar SharedPreferences
      _prefs = await SharedPreferences.getInstance();
      
      // Initialize Hive boxes / Inicializar caixas do Hive
      _stringBox = await Hive.openBox<String>('strings');
      _intBox = await Hive.openBox<int>('ints');
      _boolBox = await Hive.openBox<bool>('bools');
      _doubleBox = await Hive.openBox<double>('doubles');
      _listBox = await Hive.openBox<List<dynamic>>('lists');
      _mapBox = await Hive.openBox<Map<dynamic, dynamic>>('maps');
      
      print('✅ Storage service initialized successfully / Serviço de armazenamento inicializado com sucesso');
    } catch (e) {
      print('❌ Error initializing storage service / Erro ao inicializar serviço de armazenamento: $e');
      rethrow;
    }
  }

  // String operations / Operações de string
  Future<void> setString(String key, String value) async {
    try {
      await _prefs?.setString(key, value);
      await _stringBox.put(key, value);
    } catch (e) {
      print('Error setting string / Erro ao definir string: $e');
    }
  }

  String? getString(String key) {
    try {
      return _prefs?.getString(key) ?? _stringBox.get(key);
    } catch (e) {
      print('Error getting string / Erro ao obter string: $e');
      return null;
    }
  }

  // Integer operations / Operações de inteiro
  Future<void> setInt(String key, int value) async {
    try {
      await _prefs?.setInt(key, value);
      await _intBox.put(key, value);
    } catch (e) {
      print('Error setting int / Erro ao definir int: $e');
    }
  }

  int? getInt(String key) {
    try {
      return _prefs?.getInt(key) ?? _intBox.get(key);
    } catch (e) {
      print('Error getting int / Erro ao obter int: $e');
      return null;
    }
  }

  // Boolean operations / Operações de booleano
  Future<void> setBool(String key, bool value) async {
    try {
      await _prefs?.setBool(key, value);
      await _boolBox.put(key, value);
    } catch (e) {
      print('Error setting bool / Erro ao definir bool: $e');
    }
  }

  bool? getBool(String key) {
    try {
      return _prefs?.getBool(key) ?? _boolBox.get(key);
    } catch (e) {
      print('Error getting bool / Erro ao obter bool: $e');
      return null;
    }
  }

  // Double operations / Operações de double
  Future<void> setDouble(String key, double value) async {
    try {
      await _prefs?.setDouble(key, value);
      await _doubleBox.put(key, value);
    } catch (e) {
      print('Error setting double / Erro ao definir double: $e');
    }
  }

  double? getDouble(String key) {
    try {
      return _prefs?.getDouble(key) ?? _doubleBox.get(key);
    } catch (e) {
      print('Error getting double / Erro ao obter double: $e');
      return null;
    }
  }

  // List operations / Operações de lista
  Future<void> setStringList(String key, List<String> value) async {
    try {
      await _prefs?.setStringList(key, value);
      await _listBox.put(key, value);
    } catch (e) {
      print('Error setting string list / Erro ao definir lista de strings: $e');
    }
  }

  List<String>? getStringList(String key) {
    try {
      return _prefs?.getStringList(key) ?? _listBox.get(key)?.cast<String>();
    } catch (e) {
      print('Error getting string list / Erro ao obter lista de strings: $e');
      return null;
    }
  }

  // Map operations / Operações de mapa
  Future<void> setMap(String key, Map<String, dynamic> value) async {
    try {
      await _mapBox.put(key, value);
    } catch (e) {
      print('Error setting map / Erro ao definir mapa: $e');
    }
  }

  Map<String, dynamic>? getMap(String key) {
    try {
      final map = _mapBox.get(key);
      if (map != null) {
        return Map<String, dynamic>.from(map);
      }
      return null;
    } catch (e) {
      print('Error getting map / Erro ao obter mapa: $e');
      return null;
    }
  }

  // Remove operations / Operações de remoção
  Future<void> remove(String key) async {
    try {
      await _prefs?.remove(key);
      await _stringBox.delete(key);
      await _intBox.delete(key);
      await _boolBox.delete(key);
      await _doubleBox.delete(key);
      await _listBox.delete(key);
      await _mapBox.delete(key);
    } catch (e) {
      print('Error removing key / Erro ao remover chave: $e');
    }
  }

  // Clear all data / Limpar todos os dados
  Future<void> clear() async {
    try {
      await _prefs?.clear();
      await _stringBox.clear();
      await _intBox.clear();
      await _boolBox.clear();
      await _doubleBox.clear();
      await _listBox.clear();
      await _mapBox.clear();
    } catch (e) {
      print('Error clearing storage / Erro ao limpar armazenamento: $e');
    }
  }

  // Check if key exists / Verificar se chave existe
  bool containsKey(String key) {
    try {
      return _prefs?.containsKey(key) ?? 
             _stringBox.containsKey(key) ||
             _intBox.containsKey(key) ||
             _boolBox.containsKey(key) ||
             _doubleBox.containsKey(key) ||
             _listBox.containsKey(key) ||
             _mapBox.containsKey(key);
    } catch (e) {
      print('Error checking key existence / Erro ao verificar existência da chave: $e');
      return false;
    }
  }

  // Get all keys / Obter todas as chaves
  Set<String> getKeys() {
    try {
      final keys = <String>{};
      keys.addAll(_prefs?.getKeys() ?? {});
      keys.addAll(_stringBox.keys.cast<String>());
      keys.addAll(_intBox.keys.cast<String>());
      keys.addAll(_boolBox.keys.cast<String>());
      keys.addAll(_doubleBox.keys.cast<String>());
      keys.addAll(_listBox.keys.cast<String>());
      keys.addAll(_mapBox.keys.cast<String>());
      return keys;
    } catch (e) {
      print('Error getting keys / Erro ao obter chaves: $e');
      return {};
    }
  }

  // Storage size / Tamanho do armazenamento
  Future<int> getStorageSize() async {
    try {
      int size = 0;
      
      // Calculate SharedPreferences size / Calcular tamanho do SharedPreferences
      final prefsKeys = _prefs?.getKeys() ?? {};
      for (final key in prefsKeys) {
        final value = _prefs?.get(key);
        if (value is String) {
          size += key.length + value.length;
        } else if (value is int) {
          size += key.length + 8; // 8 bytes for int / 8 bytes para int
        } else if (value is bool) {
          size += key.length + 1; // 1 byte for bool / 1 byte para bool
        } else if (value is double) {
          size += key.length + 8; // 8 bytes for double / 8 bytes para double
        } else if (value is List<String>) {
          size += key.length + value.join().length;
        }
      }
      
      return size;
    } catch (e) {
      print('Error calculating storage size / Erro ao calcular tamanho do armazenamento: $e');
      return 0;
    }
  }

  // Close all boxes / Fechar todas as caixas
  Future<void> close() async {
    try {
      await _stringBox.close();
      await _intBox.close();
      await _boolBox.close();
      await _doubleBox.close();
      await _listBox.close();
      await _mapBox.close();
    } catch (e) {
      print('Error closing storage / Erro ao fechar armazenamento: $e');
    }
  }
}
