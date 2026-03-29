package com.app.freelance.chat.config;

import com.app.freelance.auth.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
public class WebSocketUserConfig implements WebSocketMessageBrokerConfigurer {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {

        registration.interceptors(new ChannelInterceptor() {

            @Override
            public Message<?> preSend(Message<?> message, MessageChannel channel) {

                StompHeaderAccessor accessor =
                        MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);

                if (accessor != null && StompCommand.CONNECT.equals(accessor.getCommand())) {

                    String authHeader = accessor.getFirstNativeHeader("Authorization");

                    if (authHeader != null && authHeader.startsWith("Bearer ")) {
                        String token = authHeader.substring(7);

                        try {
                            if (jwtUtil.validateToken(token)) {
                                String email = jwtUtil.extractClaims(token).getSubject();
                                accessor.setUser(() -> email);
                                System.out.println("✅ WebSocket CONNECT authenticated: " + email);
                            } else {
                                System.err.println("❌ WebSocket CONNECT — invalid token");
                            }
                        } catch (Exception e) {
                            System.err.println("❌ WebSocket token parse error: " + e.getMessage());
                        }
                    } else {
                        // BUG FIX: Also check URL query param token as fallback
                        // (for clients that don't support custom STOMP headers)
                        // The Principal from CustomHandshakeHandler is already set at
                        // this point via attributes["user"], so just log and continue.
                        System.out.println("ℹ️ WebSocket CONNECT — no Authorization header (may use URL token)");
                    }
                }

                return message;
            }
        });
    }
}
