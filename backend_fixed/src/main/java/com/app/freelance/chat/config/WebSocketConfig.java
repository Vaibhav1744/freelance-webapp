package com.app.freelance.chat.config;

import com.app.freelance.auth.security.CustomHandshakeHandler;
import com.app.freelance.auth.security.JwtUtil;
import com.app.freelance.auth.security.WebSocketAuthInterceptor;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.*;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    private final JwtUtil jwtUtil;

    public WebSocketConfig(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        config.enableSimpleBroker("/topic", "/queue");
        config.setApplicationDestinationPrefixes("/app");
        config.setUserDestinationPrefix("/user");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws-chat")
                .setAllowedOriginPatterns("*")
                // BUG FIX: The original config had the endpoint registered but was
                // MISSING the WebSocketAuthInterceptor and CustomHandshakeHandler.
                // Without the interceptor, attributes["user"] is never set.
                // Without the HandshakeHandler, Principal is always null, causing
                // @MessageMapping methods and convertAndSendToUser() to fail silently.
                .addInterceptors(new WebSocketAuthInterceptor(jwtUtil))
                .setHandshakeHandler(new CustomHandshakeHandler())
                .withSockJS();
    }
}
