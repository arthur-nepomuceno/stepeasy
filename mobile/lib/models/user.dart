/**
 * User Model - StepEasy Mobile App
 * Modelo de Usuário - App Mobile StepEasy
 * 
 * This file contains the User model and related classes.
 * Este arquivo contém o modelo User e classes relacionadas.
 */

import 'package:json_annotation/json_annotation.dart';
import 'package:uuid/uuid.dart';

part 'user.g.dart';

/// User session model / Modelo de sessão de usuário
@JsonSerializable()
class UserSession {
  final String id;
  final String deviceType;
  final String? terminalId;
  final String preferredLanguage;
  final String preferredSizeSystem;
  final String? ipAddress;
  final String? userAgent;
  final bool isActive;
  final DateTime createdAt;
  final DateTime updatedAt;
  final DateTime lastActivity;

  const UserSession({
    required this.id,
    required this.deviceType,
    this.terminalId,
    required this.preferredLanguage,
    required this.preferredSizeSystem,
    this.ipAddress,
    this.userAgent,
    required this.isActive,
    required this.createdAt,
    required this.updatedAt,
    required this.lastActivity,
  });

  factory UserSession.fromJson(Map<String, dynamic> json) => _$UserSessionFromJson(json);
  Map<String, dynamic> toJson() => _$UserSessionToJson(this);

  /// Create a new user session / Criar uma nova sessão de usuário
  factory UserSession.create({
    required String deviceType,
    String? terminalId,
    String preferredLanguage = 'pt',
    String preferredSizeSystem = 'br',
    String? ipAddress,
    String? userAgent,
  }) {
    final now = DateTime.now();
    return UserSession(
      id: const Uuid().v4(),
      deviceType: deviceType,
      terminalId: terminalId,
      preferredLanguage: preferredLanguage,
      preferredSizeSystem: preferredSizeSystem,
      ipAddress: ipAddress,
      userAgent: userAgent,
      isActive: true,
      createdAt: now,
      updatedAt: now,
      lastActivity: now,
    );
  }

  /// Update last activity / Atualizar última atividade
  UserSession updateActivity() {
    return copyWith(
      lastActivity: DateTime.now(),
      updatedAt: DateTime.now(),
    );
  }

  /// Deactivate session / Desativar sessão
  UserSession deactivate() {
    return copyWith(
      isActive: false,
      updatedAt: DateTime.now(),
    );
  }

  UserSession copyWith({
    String? id,
    String? deviceType,
    String? terminalId,
    String? preferredLanguage,
    String? preferredSizeSystem,
    String? ipAddress,
    String? userAgent,
    bool? isActive,
    DateTime? createdAt,
    DateTime? updatedAt,
    DateTime? lastActivity,
  }) {
    return UserSession(
      id: id ?? this.id,
      deviceType: deviceType ?? this.deviceType,
      terminalId: terminalId ?? this.terminalId,
      preferredLanguage: preferredLanguage ?? this.preferredLanguage,
      preferredSizeSystem: preferredSizeSystem ?? this.preferredSizeSystem,
      ipAddress: ipAddress ?? this.ipAddress,
      userAgent: userAgent ?? this.userAgent,
      isActive: isActive ?? this.isActive,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      lastActivity: lastActivity ?? this.lastActivity,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is UserSession && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;

  @override
  String toString() {
    return 'UserSession(id: $id, deviceType: $deviceType, isActive: $isActive)';
  }
}

/// User preferences model / Modelo de preferências do usuário
@JsonSerializable()
class UserPreferences {
  final String language;
  final String sizeSystem;
  final bool notificationsEnabled;
  final bool darkModeEnabled;
  final String? favoriteBrand;
  final List<String> favoriteCategories;
  final Map<String, dynamic> customSettings;

  const UserPreferences({
    required this.language,
    required this.sizeSystem,
    required this.notificationsEnabled,
    required this.darkModeEnabled,
    this.favoriteBrand,
    required this.favoriteCategories,
    required this.customSettings,
  });

  factory UserPreferences.fromJson(Map<String, dynamic> json) => _$UserPreferencesFromJson(json);
  Map<String, dynamic> toJson() => _$UserPreferencesToJson(this);

  /// Create default preferences / Criar preferências padrão
  factory UserPreferences.defaults() {
    return const UserPreferences(
      language: 'pt',
      sizeSystem: 'br',
      notificationsEnabled: true,
      darkModeEnabled: false,
      favoriteCategories: [],
      customSettings: {},
    );
  }

  /// Update language / Atualizar idioma
  UserPreferences updateLanguage(String language) {
    return copyWith(language: language);
  }

  /// Update size system / Atualizar sistema de tamanhos
  UserPreferences updateSizeSystem(String sizeSystem) {
    return copyWith(sizeSystem: sizeSystem);
  }

  /// Toggle notifications / Alternar notificações
  UserPreferences toggleNotifications() {
    return copyWith(notificationsEnabled: !notificationsEnabled);
  }

  /// Toggle dark mode / Alternar modo escuro
  UserPreferences toggleDarkMode() {
    return copyWith(darkModeEnabled: !darkModeEnabled);
  }

  /// Add favorite category / Adicionar categoria favorita
  UserPreferences addFavoriteCategory(String category) {
    if (favoriteCategories.contains(category)) {
      return this;
    }
    return copyWith(favoriteCategories: [...favoriteCategories, category]);
  }

  /// Remove favorite category / Remover categoria favorita
  UserPreferences removeFavoriteCategory(String category) {
    return copyWith(
      favoriteCategories: favoriteCategories.where((c) => c != category).toList(),
    );
  }

  /// Update custom setting / Atualizar configuração personalizada
  UserPreferences updateCustomSetting(String key, dynamic value) {
    final updatedSettings = Map<String, dynamic>.from(customSettings);
    updatedSettings[key] = value;
    return copyWith(customSettings: updatedSettings);
  }

  /// Remove custom setting / Remover configuração personalizada
  UserPreferences removeCustomSetting(String key) {
    final updatedSettings = Map<String, dynamic>.from(customSettings);
    updatedSettings.remove(key);
    return copyWith(customSettings: updatedSettings);
  }

  UserPreferences copyWith({
    String? language,
    String? sizeSystem,
    bool? notificationsEnabled,
    bool? darkModeEnabled,
    String? favoriteBrand,
    List<String>? favoriteCategories,
    Map<String, dynamic>? customSettings,
  }) {
    return UserPreferences(
      language: language ?? this.language,
      sizeSystem: sizeSystem ?? this.sizeSystem,
      notificationsEnabled: notificationsEnabled ?? this.notificationsEnabled,
      darkModeEnabled: darkModeEnabled ?? this.darkModeEnabled,
      favoriteBrand: favoriteBrand ?? this.favoriteBrand,
      favoriteCategories: favoriteCategories ?? this.favoriteCategories,
      customSettings: customSettings ?? this.customSettings,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is UserPreferences &&
        other.language == language &&
        other.sizeSystem == sizeSystem &&
        other.notificationsEnabled == notificationsEnabled &&
        other.darkModeEnabled == darkModeEnabled &&
        other.favoriteBrand == favoriteBrand;
  }

  @override
  int get hashCode {
    return Object.hash(
      language,
      sizeSystem,
      notificationsEnabled,
      darkModeEnabled,
      favoriteBrand,
    );
  }

  @override
  String toString() {
    return 'UserPreferences(language: $language, sizeSystem: $sizeSystem, notificationsEnabled: $notificationsEnabled, darkModeEnabled: $darkModeEnabled)';
  }
}

/// User model / Modelo de usuário
@JsonSerializable()
class User {
  final String id;
  final UserSession? currentSession;
  final UserPreferences preferences;
  final DateTime createdAt;
  final DateTime updatedAt;

  const User({
    required this.id,
    this.currentSession,
    required this.preferences,
    required this.createdAt,
    required this.updatedAt,
  });

  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);
  Map<String, dynamic> toJson() => _$UserToJson(this);

  /// Create a new user / Criar um novo usuário
  factory User.create({
    UserSession? session,
    UserPreferences? preferences,
  }) {
    final now = DateTime.now();
    return User(
      id: const Uuid().v4(),
      currentSession: session,
      preferences: preferences ?? UserPreferences.defaults(),
      createdAt: now,
      updatedAt: now,
    );
  }

  /// Update current session / Atualizar sessão atual
  User updateSession(UserSession session) {
    return copyWith(
      currentSession: session,
      updatedAt: DateTime.now(),
    );
  }

  /// Clear current session / Limpar sessão atual
  User clearSession() {
    return copyWith(
      currentSession: null,
      updatedAt: DateTime.now(),
    );
  }

  /// Update preferences / Atualizar preferências
  User updatePreferences(UserPreferences preferences) {
    return copyWith(
      preferences: preferences,
      updatedAt: DateTime.now(),
    );
  }

  /// Check if user has active session / Verificar se usuário tem sessão ativa
  bool get hasActiveSession {
    return currentSession?.isActive ?? false;
  }

  /// Get user display name / Obter nome de exibição do usuário
  String get displayName {
    return 'User $id';
  }

  /// Get user language / Obter idioma do usuário
  String get language {
    return preferences.language;
  }

  /// Get user size system / Obter sistema de tamanhos do usuário
  String get sizeSystem {
    return preferences.sizeSystem;
  }

  /// Check if notifications are enabled / Verificar se notificações estão habilitadas
  bool get notificationsEnabled {
    return preferences.notificationsEnabled;
  }

  /// Check if dark mode is enabled / Verificar se modo escuro está habilitado
  bool get darkModeEnabled {
    return preferences.darkModeEnabled;
  }

  User copyWith({
    String? id,
    UserSession? currentSession,
    UserPreferences? preferences,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return User(
      id: id ?? this.id,
      currentSession: currentSession ?? this.currentSession,
      preferences: preferences ?? this.preferences,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }

  @override
  bool operator ==(Object other) {
    if (identical(this, other)) return true;
    return other is User && other.id == id;
  }

  @override
  int get hashCode => id.hashCode;

  @override
  String toString() {
    return 'User(id: $id, hasActiveSession: $hasActiveSession, language: $language)';
  }
}
