import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import React from "react";

const _Layout = () => {
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <Label>Home</Label>
                <Icon sf="house.fill" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="search">
                <Label>Search</Label>
                <Icon sf="magnifyingglass" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="saved">
                <Label>Saved</Label>
                <Icon sf="bookmark.fill" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="profile">
                <Label>Profile</Label>
                <Icon sf="person.fill" />
            </NativeTabs.Trigger>
        </NativeTabs>
    );
};

export default _Layout;
