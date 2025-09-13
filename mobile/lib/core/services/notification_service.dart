/**
 * Notification Service - StepEasy Mobile App
 * Serviço de Notificação - App Mobile StepEasy
 * 
 * This service handles local notifications.
 * Este serviço gerencia notificações locais.
 */

import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:flutter/foundation.dart';

class NotificationService {
  // Singleton instance / Instância singleton
  static final NotificationService _instance = NotificationService._internal();
  static NotificationService get instance => _instance;
  
  // Private constructor / Construtor privado
  NotificationService._internal();
  
  // Flutter local notifications plugin / Plugin de notificações locais do Flutter
  final FlutterLocalNotificationsPlugin _notifications = FlutterLocalNotificationsPlugin();
  
  // Initialization flag / Flag de inicialização
  bool _isInitialized = false;

  /// Initialize the notification service / Inicializar o serviço de notificações
  Future<void> initialize() async {
    if (_isInitialized) return;
    
    try {
      // Android initialization settings / Configurações de inicialização do Android
      const AndroidInitializationSettings androidSettings = AndroidInitializationSettings('@mipmap/ic_launcher');
      
      // iOS initialization settings / Configurações de inicialização do iOS
      const DarwinInitializationSettings iosSettings = DarwinInitializationSettings(
        requestAlertPermission: true,
        requestBadgePermission: true,
        requestSoundPermission: true,
      );
      
      // Combined initialization settings / Configurações de inicialização combinadas
      const InitializationSettings settings = InitializationSettings(
        android: androidSettings,
        iOS: iosSettings,
      );
      
      // Initialize the plugin / Inicializar o plugin
      await _notifications.initialize(
        settings,
        onDidReceiveNotificationResponse: _onNotificationTapped,
      );
      
      _isInitialized = true;
      print('✅ Notification service initialized successfully / Serviço de notificações inicializado com sucesso');
    } catch (e) {
      print('❌ Error initializing notification service / Erro ao inicializar serviço de notificações: $e');
      rethrow;
    }
  }

  /// Handle notification tap / Lidar com toque na notificação
  void _onNotificationTapped(NotificationResponse response) {
    print('📱 Notification tapped / Notificação tocada: ${response.payload}');
    // Handle notification tap logic here / Lidar com lógica de toque na notificação aqui
  }

  /// Show simple notification / Mostrar notificação simples
  Future<void> showSimpleNotification({
    required int id,
    required String title,
    required String body,
    String? payload,
  }) async {
    if (!_isInitialized) {
      print('⚠️ Notification service not initialized / Serviço de notificações não inicializado');
      return;
    }

    try {
      const AndroidNotificationDetails androidDetails = AndroidNotificationDetails(
        'stepEasy_channel',
        'StepEasy Notifications',
        channelDescription: 'Notifications for StepEasy app / Notificações para o app StepEasy',
        importance: Importance.high,
        priority: Priority.high,
        showWhen: true,
      );

      const DarwinNotificationDetails iosDetails = DarwinNotificationDetails(
        presentAlert: true,
        presentBadge: true,
        presentSound: true,
      );

      const NotificationDetails details = NotificationDetails(
        android: androidDetails,
        iOS: iosDetails,
      );

      await _notifications.show(
        id,
        title,
        body,
        details,
        payload: payload,
      );

      print('✅ Simple notification shown / Notificação simples exibida: $title');
    } catch (e) {
      print('❌ Error showing simple notification / Erro ao exibir notificação simples: $e');
    }
  }

  /// Show assistance request notification / Mostrar notificação de solicitação de assistência
  Future<void> showAssistanceRequestNotification({
    required String customerSessionId,
    required int productCount,
  }) async {
    await showSimpleNotification(
      id: 1,
      title: 'Assistance Requested / Assistência Solicitada',
      body: 'Customer needs help with $productCount products / Cliente precisa de ajuda com $productCount produtos',
      payload: 'assistance_request:$customerSessionId',
    );
  }

  /// Show product selection notification / Mostrar notificação de seleção de produto
  Future<void> showProductSelectionNotification({
    required String productName,
    required String size,
  }) async {
    await showSimpleNotification(
      id: 2,
      title: 'Product Selected / Produto Selecionado',
      body: '$productName (Size $size) added to selection / $productName (Tamanho $size) adicionado à seleção',
      payload: 'product_selected:$productName:$size',
    );
  }

  /// Show cart update notification / Mostrar notificação de atualização do carrinho
  Future<void> showCartUpdateNotification({
    required int itemCount,
    required double totalPrice,
  }) async {
    await showSimpleNotification(
      id: 3,
      title: 'Cart Updated / Carrinho Atualizado',
      body: '$itemCount items, Total: \$${totalPrice.toStringAsFixed(2)} / $itemCount itens, Total: \$${totalPrice.toStringAsFixed(2)}',
      payload: 'cart_updated:$itemCount:$totalPrice',
    );
  }

  /// Show error notification / Mostrar notificação de erro
  Future<void> showErrorNotification({
    required String message,
  }) async {
    await showSimpleNotification(
      id: 4,
      title: 'Error / Erro',
      body: message,
      payload: 'error:$message',
    );
  }

  /// Show success notification / Mostrar notificação de sucesso
  Future<void> showSuccessNotification({
    required String message,
  }) async {
    await showSimpleNotification(
      id: 5,
      title: 'Success / Sucesso',
      body: message,
      payload: 'success:$message',
    );
  }

  /// Show info notification / Mostrar notificação de informação
  Future<void> showInfoNotification({
    required String title,
    required String message,
  }) async {
    await showSimpleNotification(
      id: 6,
      title: title,
      body: message,
      payload: 'info:$title:$message',
    );
  }

  /// Cancel notification / Cancelar notificação
  Future<void> cancelNotification(int id) async {
    if (!_isInitialized) return;

    try {
      await _notifications.cancel(id);
      print('✅ Notification cancelled / Notificação cancelada: $id');
    } catch (e) {
      print('❌ Error cancelling notification / Erro ao cancelar notificação: $e');
    }
  }

  /// Cancel all notifications / Cancelar todas as notificações
  Future<void> cancelAllNotifications() async {
    if (!_isInitialized) return;

    try {
      await _notifications.cancelAll();
      print('✅ All notifications cancelled / Todas as notificações canceladas');
    } catch (e) {
      print('❌ Error cancelling all notifications / Erro ao cancelar todas as notificações: $e');
    }
  }

  /// Get pending notifications / Obter notificações pendentes
  Future<List<PendingNotificationRequest>> getPendingNotifications() async {
    if (!_isInitialized) return [];

    try {
      return await _notifications.pendingNotificationRequests();
    } catch (e) {
      print('❌ Error getting pending notifications / Erro ao obter notificações pendentes: $e');
      return [];
    }
  }

  /// Schedule notification / Agendar notificação
  Future<void> scheduleNotification({
    required int id,
    required String title,
    required String body,
    required DateTime scheduledDate,
    String? payload,
  }) async {
    if (!_isInitialized) {
      print('⚠️ Notification service not initialized / Serviço de notificações não inicializado');
      return;
    }

    try {
      const AndroidNotificationDetails androidDetails = AndroidNotificationDetails(
        'stepEasy_scheduled_channel',
        'StepEasy Scheduled Notifications',
        channelDescription: 'Scheduled notifications for StepEasy app / Notificações agendadas para o app StepEasy',
        importance: Importance.high,
        priority: Priority.high,
      );

      const DarwinNotificationDetails iosDetails = DarwinNotificationDetails(
        presentAlert: true,
        presentBadge: true,
        presentSound: true,
      );

      const NotificationDetails details = NotificationDetails(
        android: androidDetails,
        iOS: iosDetails,
      );

      await _notifications.zonedSchedule(
        id,
        title,
        body,
        scheduledDate,
        details,
        payload: payload,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
      );

      print('✅ Notification scheduled / Notificação agendada: $title at $scheduledDate');
    } catch (e) {
      print('❌ Error scheduling notification / Erro ao agendar notificação: $e');
    }
  }

  /// Request permissions / Solicitar permissões
  Future<bool> requestPermissions() async {
    if (!_isInitialized) return false;

    try {
      // Android permissions are handled automatically / Permissões do Android são gerenciadas automaticamente
      
      // iOS permissions / Permissões do iOS
      if (defaultTargetPlatform == TargetPlatform.iOS) {
        final result = await _notifications
            .resolvePlatformSpecificImplementation<IOSFlutterLocalNotificationsPlugin>()
            ?.requestPermissions(
              alert: true,
              badge: true,
              sound: true,
            );
        
        return result ?? false;
      }
      
      return true;
    } catch (e) {
      print('❌ Error requesting permissions / Erro ao solicitar permissões: $e');
      return false;
    }
  }

  /// Check if notifications are enabled / Verificar se notificações estão habilitadas
  Future<bool> areNotificationsEnabled() async {
    if (!_isInitialized) return false;

    try {
      if (defaultTargetPlatform == TargetPlatform.iOS) {
        final result = await _notifications
            .resolvePlatformSpecificImplementation<IOSFlutterLocalNotificationsPlugin>()
            ?.checkPermissions();
        
        return result?.isEnabled ?? false;
      }
      
      // Android notifications are enabled by default / Notificações do Android estão habilitadas por padrão
      return true;
    } catch (e) {
      print('❌ Error checking notification permissions / Erro ao verificar permissões de notificação: $e');
      return false;
    }
  }
}
